// Combine all job boards into one clean list: remote, your roles, no duplicates, nothing seen before.
const S = $('Settings').first().json;
const SOURCES = [
  'JSearch: LinkedIn, Indeed, Glassdoor… (1)', 'JSearch: LinkedIn, Indeed, Glassdoor… (2)',
  'Adzuna UK', 'Adzuna USA', 'Adzuna Australia',
  'Himalayas (1)', 'Himalayas (2)', 'Jobicy', 'RemoteOK', 'Remotive', 'Arbeitnow',
  'We Work Remotely', 'Working Nomads',
];
const ROLE = /linux|unix|red ?hat|rhel|kubernetes|k8s|openshift|okd|rancher|devops|dev ops|devsecops|sre\b|site reliability|platform engineer|cloud|aws|azure|gcp|google cloud|infrastructure|infra\b|data ?cent(er|re)|vmware|virtuali[sz]ation|proxmox|nutanix|ansible|terraform|system(s)? (engineer|administrator|admin|architect)|sysadmin|it operations|it manager|it project manager|technical project manager|head of (it|infrastructure)|observability|monitoring engineer|backup|storage engineer/i;
const NOT = /\b(junior|jr\.?|intern(ship)?|graduate|entry[- ]level|student|trainee|apprentice)\b|sales|marketing|account (executive|manager)|recruit|designer|front[- ]?end|ios\b|android|copywriter|customer (support|success)|teacher|tutor|nurse|accountant/i;
const strip = (h) => String(h || '').replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<br\s*\/?>|<\/p>|<\/li>|<\/h\d>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;|&rsquo;|&lsquo;/g, "'")
  .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const pick = (o, keys) => { for (const k of keys) { const v = k.split('.').reduce((a, p) => (a == null ? a : a[p]), o); if (v != null && v !== '') return v; } return ''; };
const money = (j) => {
  const min = pick(j, ['job_min_salary', 'salary_min', 'minSalary', 'annualSalaryMin', 'salaryMin']);
  const max = pick(j, ['job_max_salary', 'salary_max', 'maxSalary', 'annualSalaryMax', 'salaryMax']);
  const cur = pick(j, ['job_salary_currency', 'salary_currency', 'currency', 'salaryCurrency']);
  const per = pick(j, ['job_salary_period', 'salary_period', 'salaryPeriod']);
  if (min || max) return `${min || '?'}–${max || '?'} ${cur || ''} ${per ? '/' + String(per).toLowerCase() : ''}`.replace(/\s+/g, ' ').trim();
  return String(pick(j, ['salary', 'salary_range']) || '');
};
const rss = (xml) => [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
  const g = (t) => { const r = m[1].match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)<\\/${t}>`)); return r ? r[1].replace(/<!\[CDATA\[|\]\]>/g, '').trim() : ''; };
  const title = strip(g('title')); const i = title.indexOf(':');
  return { title: i > 0 ? title.slice(i + 1).trim() : title, company: i > 0 ? title.slice(0, i).trim() : '', url: g('link') || g('guid'),
    description: g('description'), location: g('region') || 'Remote', published: g('pubDate'), remote: true };
});
function listFrom(name, raw) {
  let body = raw;
  if (typeof raw === 'string') { const t = raw.trim(); if (t.startsWith('<')) return rss(t); try { body = JSON.parse(t); } catch { return []; } }
  if (Array.isArray(body)) return body.filter((x) => x && (x.position || x.title || x.id) && !x.legal);    // RemoteOK: 1st row is a notice
  for (const k of ['data', 'jobs', 'results', 'items']) if (Array.isArray(body?.[k])) return body[k];
  return [];
}
const report = []; const all = [];
for (const name of SOURCES) {
  let items = [];
  try { items = $(name).all(); } catch { report.push(`${name}: not run`); continue; }
  const j = items[0]?.json || {};
  if (j.error) { report.push(`${name}: ✗ ${String(j.error.message || j.error).slice(0, 80)}`); continue; }
  const rows = listFrom(name, j.data ?? j);
  let n = 0;
  for (const r of rows) {
    const title = strip(pick(r, ['job_title', 'title', 'position', 'jobTitle'])).slice(0, 160);
    const url = String(pick(r, ['job_apply_link', 'applicationLink', 'redirect_url', 'url', 'apply_url', 'link', 'guid']));
    if (!title || !/^https?:\/\//.test(url)) continue;
    const publisher = String(pick(r, ['job_publisher']) || '');
    const description = strip(pick(r, ['job_description', 'description', 'jobDescription', 'jobExcerpt', 'excerpt']));
    const location = strip([pick(r, ['job_country']), pick(r, ['candidate_required_location', 'location.display_name', 'location', 'jobGeo']), (pick(r, ['locationRestrictions']) || []).toString()].filter(Boolean).join(' · '));
    const remoteBoard = !/Adzuna|JSearch|Arbeitnow/.test(name);
    const remote = remoteBoard || r.job_is_remote === true || r.remote === true || /remote|anywhere|work from home|wfh/i.test(`${title} ${location} ${description.slice(0, 1500)}`);
    all.push({
      title, url, remote, location: location.slice(0, 160), description: description.slice(0, 12000),
      company: strip(pick(r, ['employer_name', 'companyName', 'company_name', 'company.display_name', 'company'])).slice(0, 100),
      salary: money(r), published: String(pick(r, ['job_posted_at_datetime_utc', 'pubDate', 'publication_date', 'created', 'created_at', 'date', 'pub_date', 'published'])),
      contract: String(pick(r, ['job_employment_type', 'employmentType', 'job_type', 'jobType', 'contract_type', 'contract_time']) || '').toString(),
      source: name.startsWith('JSearch') ? (publisher || 'Google Jobs') : name.replace(/ \(\d\)$/, ''),
      linkedin: /linkedin/i.test(publisher) || /linkedin\.com/i.test(url),
    });
    n++;
  }
  report.push(`${name}: ${n}`);
}
// emails written in the post (only real ones, never guessed)
const emailIn = (t) => (String(t).match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []).find((e) => !/noreply|no-reply|example\.|\.png|\.jpg/i.test(e)) || '';
const sd = $getWorkflowStaticData('global'); sd.seen = sd.seen || {};
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const keep = new Map(); let dropped = { role: 0, remote: 0, dup: 0, seen: 0 };
for (const j of all) {
  if (!ROLE.test(j.title) || NOT.test(j.title)) { dropped.role++; continue; }
  if (!j.remote) { dropped.remote++; continue; }
  const key = norm(j.company) + '|' + norm(j.title);
  const urlKey = j.url.split('?')[0];
  if (sd.seen[urlKey] || sd.seen[key]) { dropped.seen++; continue; }
  if (keep.has(key)) { const old = keep.get(key); if (j.linkedin && !old.linkedin) keep.set(key, j); dropped.dup++; continue; }
  keep.set(key, j);
}
const date = (s) => { const t = Date.parse(s); return Number.isNaN(t) ? 0 : t; };
const list = [...keep.values()]
  .sort((a, b) => (b.linkedin - a.linkedin) || (date(b.published) - date(a.published)))
  .slice(0, S.maxJobs)
  .map((j, i) => ({ ...j, id: Date.now().toString(36) + i.toString(36), contact_email: emailIn(j.description), urlKey: j.url.split('?')[0], key: norm(j.company) + '|' + norm(j.title) }));
sd.lastSearch = { at: new Date().toISOString(), found: all.length, kept: list.length, dropped, report };
if (!list.length) return [{ json: { none: true, report, dropped, found: all.length } }];
return list.map((j) => ({ json: j }));
