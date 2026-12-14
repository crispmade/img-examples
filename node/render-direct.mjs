import { writeFileSync } from 'node:fs';

const apiKey = process.env.CRISPMADE_API_KEY;
if (!apiKey) {
  console.error('Set CRISPMADE_API_KEY first (get 50 free renders at https://img.crispmade.com/#signup)');
  process.exit(1);
}

const res = await fetch('https://img.crispmade.com/v1/render', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    template: 'saas-kpi',
    format: 'png',
    dpr: 1,
    params: {
      title: 'Weekly Product Digest',
      period: 'Last 7 Days',
      m1Label: 'MRR',
      m1Value: '$18,420',
      m1Delta: '+14.2%',
      series: '12,15,18,22,25,31,38',
    },
  }),
});

if (!res.ok) {
  console.error(res.status, await res.text());
  process.exit(1);
}

const buf = Buffer.from(await res.arrayBuffer());
writeFileSync('kpi-card.png', buf);
console.log(
  `Saved kpi-card.png (${buf.length} bytes, ${res.headers.get('x-render-ms')}ms, remaining=${res.headers.get('x-credits-remaining')})`,
);
