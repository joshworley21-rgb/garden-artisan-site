// Records last week's enquiries and Google search visits from Google Analytics 4.
//
// Appends one row per week to the JSON file given as the first argument (kept on
// the `stats` branch, so it never touches main or triggers a deploy). The Friday
// SEO run reads it to say whether the SEO work is bringing in enquiries.
//
// Counts the events the site already sends (src/lib/analytics.ts):
//   generate_lead  enquiry form sent
//   contact        phone or WhatsApp tap
//
// Needs:
//   GA4_PROPERTY_ID           numeric property ID (GA4 Admin > Property details)
//   GA4_SERVICE_ACCOUNT_JSON  the whole JSON key of a service account that has
//                             Viewer access to the property
// The Google Analytics Data API is free at this volume.
//
// Usage: node scripts/fetch-ga4-weekly.mjs stats-data/ga4-weekly.json

import { createSign } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const file = process.argv[2];
const propertyId = (process.env.GA4_PROPERTY_ID ?? '').trim().replace(/^properties\//, '');
const keyJson = process.env.GA4_SERVICE_ACCOUNT_JSON;

if (!file) {
  console.error('Usage: node scripts/fetch-ga4-weekly.mjs <path/to/ga4-weekly.json>');
  process.exit(1);
}
if (!propertyId || !keyJson) {
  console.error('GA4_PROPERTY_ID and GA4_SERVICE_ACCOUNT_JSON must both be set. Add them as repo secrets.');
  process.exit(1);
}

let key;
try {
  key = JSON.parse(keyJson);
} catch {
  console.error('GA4_SERVICE_ACCOUNT_JSON is not valid JSON. Paste the whole downloaded key file.');
  process.exit(1);
}

const LEAD_EVENTS = ['generate_lead', 'contact'];

// --- Auth: swap a signed JWT for an access token (no extra packages needed) ---

const b64url = (input) => Buffer.from(input).toString('base64url');

const getAccessToken = async () => {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const claims = b64url(
    JSON.stringify({
      iss: key.client_email,
      scope: 'https://www.googleapis.com/auth/analytics.readonly',
      aud: key.token_uri || 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    }),
  );
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${claims}`);
  const signature = signer.sign(key.private_key).toString('base64url');

  const res = await fetch(key.token_uri || 'https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${claims}.${signature}`,
    }),
  });
  if (!res.ok) throw new Error(`Token request failed (${res.status}): ${await res.text()}`);
  return (await res.json()).access_token;
};

// --- Reports ---

const token = await getAccessToken();

const runReport = async (body) => {
  const res = await fetch(
    `https://analyticsdata.googleapis.com/v1beta/properties/${propertyId}:runReport`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
  );
  if (!res.ok) {
    const err = new Error(`GA4 report failed (${res.status}): ${await res.text()}`);
    err.status = res.status;
    throw err;
  }
  return res.json();
};

const rows = (report) =>
  (report.rows ?? []).map((r) => ({
    dims: r.dimensionValues.map((d) => d.value),
    value: Number(r.metricValues[0].value),
  }));

// Last full 7 days, ending yesterday.
const day = (offset) => {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - offset);
  return d.toISOString().slice(0, 10);
};
const range = { startDate: day(7), endDate: day(1) };

const leadFilter = {
  filter: { fieldName: 'eventName', inListFilter: { values: LEAD_EVENTS } },
};

const eventsReport = (dimensions) =>
  runReport({
    dateRanges: [range],
    dimensions: dimensions.map((name) => ({ name })),
    metrics: [{ name: 'eventCount' }],
    dimensionFilter: leadFilter,
    limit: 100,
  });

// Tries the more useful breakdown first and falls back if GA4 rejects it
// (for example a custom dimension that isn't registered on the property).
const withFallback = async (preferred, fallback) => {
  try {
    return { dims: preferred, report: await eventsReport(preferred) };
  } catch (e) {
    if (e.status !== 400) throw e;
    console.warn(`Falling back from [${preferred}] to [${fallback}]: ${e.message.slice(0, 200)}`);
    return { dims: fallback, report: await eventsReport(fallback) };
  }
};

const byChannel = rows(await eventsReport(['eventName', 'sessionDefaultChannelGroup']));
const pages = await withFallback(['eventName', 'landingPage'], ['eventName', 'pagePath']);
const methods = await withFallback(['eventName', 'customEvent:method'], ['eventName']);

const organic = rows(
  await runReport({
    dateRanges: [range],
    dimensions: [{ name: 'landingPage' }],
    metrics: [{ name: 'sessions' }],
    dimensionFilter: {
      filter: {
        fieldName: 'sessionDefaultChannelGroup',
        stringFilter: { value: 'Organic Search' },
      },
    },
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    limit: 25,
  }),
);

const total = (name) =>
  byChannel.filter((r) => r.dims[0] === name).reduce((sum, r) => sum + r.value, 0);

const row = {
  week_start: range.startDate,
  week_end: range.endDate,
  enquiry_forms: total('generate_lead'),
  phone_or_whatsapp_taps: total('contact'),
  leads_by_channel: byChannel.map((r) => ({ event: r.dims[0], channel: r.dims[1], count: r.value })),
  leads_by_page: rows(pages.report).map((r) => ({
    event: r.dims[0],
    [pages.dims[1]]: r.dims[1],
    count: r.value,
  })),
  leads_by_method: rows(methods.report).map((r) => ({
    event: r.dims[0],
    method: r.dims[1] ?? null,
    count: r.value,
  })),
  organic_sessions_by_landing_page: organic.map((r) => ({ page: r.dims[0], sessions: r.value })),
};

let history = [];
try {
  history = JSON.parse(await readFile(file, 'utf8'));
} catch {
  // First run: start a new file.
}

// One row per week; a re-run for the same week replaces it.
history = history.filter((r) => r.week_end !== row.week_end);
history.push(row);

await writeFile(file, `${JSON.stringify(history, null, 2)}\n`);
console.log(
  `${row.week_start} to ${row.week_end}: ${row.enquiry_forms} enquiry forms, ` +
    `${row.phone_or_whatsapp_taps} phone/WhatsApp taps, ` +
    `${organic.reduce((s, r) => s + r.value, 0)} Google search visits`,
);
