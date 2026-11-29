// Build the tailored CV (HTML → PDF next) and remember the application.
// Runs for new jobs (after "Tailor CV + proposal") and again when you tap "Send application".
const S = $('Settings').first().json; const M = S.master;
const sd = $getWorkflowStaticData('global'); sd.apps = sd.apps || {};
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const parse = (t) => { const s = String(t || '').replace(/```(json)?/g, ''); const a = s.indexOf('{'), b = s.lastIndexOf('}'); return JSON.parse(s.slice(a, b + 1)); };
// guard: numbers about Ahmad must exist in the master CV (or in the job post, for the proposal)
const masterText = JSON.stringify(M);
const nums = (t) => (String(t).match(/\d[\d,.]*\+?%?/g) || []).map((n) => n.replace(/[.,]$/, ''));
const okNums = (t, extra = '') => nums(t).every((n) => masterText.includes(n.replace(/[+%]/g, '')) || extra.includes(n.replace(/[+%]/g, '')));
const token = () => Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);

let apps;
if ($input.first().json.app) {
  apps = $input.all().map((i) => ({ ...i.json.app, forEmail: true }));            // "Send application" tapped
} else {
  const jobs = $('Pick best').all();
  apps = $input.all().map((it, i) => {
    const job = jobs[i].json;
    let t = {}, warn = [];
    try { t = parse(it.json.choices?.[0]?.message?.content); } catch { warn.push('AI tailoring failed: master CV used'); }
    const variant = ['cloud', 'infra', 'manager'].includes(t.cv_variant) ? t.cv_variant : job.best_cv;
    const lower = M.skills.map((s) => s.toLowerCase());
    let skills = (t.cv_skills || []).filter((s) => lower.includes(String(s).toLowerCase()));
    if (skills.length < 8) skills = [...new Set([...skills, ...M.skills])].slice(0, 16);
    const roleBullets = {};
    for (const r of M.roles.slice(0, 3)) {
      const b = (t.role_bullets?.[r.key] || []).map(String).filter((x) => x.length > 15 && okNums(x));
      roleBullets[r.key] = b.length >= 2 ? b.slice(0, 4) : r.facts.slice(0, 4);
    }
    let summary = String(t.cv_summary || '');
    if (!summary || !okNums(summary)) { if (summary) warn.push('summary had a number not in your CV: master summary used'); summary = M.summary; }
    let proposal = String(t.proposal_text || '').trim();
    if (proposal && !okNums(proposal, job.description || '')) warn.push('⚠️ the proposal has a number that is not in your CV or the post: check it before sending');
    const id = job.id;
    return { id, token: token(), status: 'new', created: new Date().toISOString(), updated: new Date().toISOString(),
      title: job.title, company: job.company, url: job.url, source: job.source, linkedin: job.linkedin, location: job.location,
      contact_email: job.contact_email, fit_score: job.fit_score, est_sar: job.estimated_monthly_sar, contract_type: job.contract_type,
      region_fit: job.region_fit, why: job.why, variant,
      headline: String(t.cv_headline || M.headlines[variant]).slice(0, 130), summary, skills, roleBullets,
      subject: String(t.email_subject || `Senior Cloud & Linux Architect — Immediate Availability for ${job.title}`).slice(0, 160),
      proposal: proposal || `I lead enterprise Linux, Kubernetes/OpenShift and hybrid-cloud infrastructure (13+ years, PMP) and can start immediately on ${job.title}. Could we book a 15-minute technical scoping call this week?`,
      bullets: (t.tailored_bullets || []).slice(0, 3).map(String),
      matched: (t.matched_keywords || []).slice(0, 10), missing: (t.missing_keywords || []).slice(0, 8), warn };
  });
  for (const a of apps) sd.apps[a.id] = a;
  const ids = Object.keys(sd.apps); if (ids.length > 400) ids.sort((x, y) => sd.apps[x].created.localeCompare(sd.apps[y].created)).slice(0, ids.length - 400).forEach((k) => delete sd.apps[k]);
}

function html(a) {
  const roles = M.roles.slice(0, 3).map((r) => {
    const bullets = a.roleBullets?.[r.key] || r.facts.slice(0, 4);
    return `<div class="role"><div class="rh"><div><b>${esc(r.titles[a.variant] || r.titles.cloud)}</b> · ${esc(r.company)}, ${esc(r.place)}</div><span>${esc(r.dates)}</span></div><ul>${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`;
  }).join('');
  const earlier = M.roles.slice(3).map((r) => `<li><b>${esc(r.titles[a.variant] || r.titles.cloud)}</b> · ${esc(r.company)}, ${esc(r.place)} (${esc(r.dates)}): ${esc(r.facts.join('; '))}</li>`).join('');
  const c = M.contact;
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(M.name)} CV</title><style>
@page{size:A4;margin:14mm 14mm 12mm}*{box-sizing:border-box}body{font:10pt/1.36 "DejaVu Sans",Arial,sans-serif;color:#1d2430;margin:0}
h1{font-size:21pt;letter-spacing:.5px;margin:0;color:#0b2545}.hl{font-size:11pt;color:#13315c;font-weight:600;margin:2px 0 6px}
.ct{font-size:9pt;color:#44505f;border-bottom:2px solid #0b2545;padding-bottom:6px;margin-bottom:8px}
h2{font-size:10.5pt;color:#0b2545;border-bottom:1px solid #c9d3df;margin:10px 0 5px;padding-bottom:2px}
.sk{display:flex;flex-wrap:wrap;gap:4px}.sk span{border:1px solid #c9d3df;border-radius:3px;padding:1px 6px;font-size:8.8pt}
.role{margin-bottom:5px;page-break-inside:avoid}.rh{display:flex;justify-content:space-between;gap:10px;font-size:9.8pt}.rh span{white-space:nowrap;color:#44505f}ul{margin:2px 0 0 16px;padding:0}li{margin:1px 0}.early li{font-size:9pt}
.two{display:flex;gap:18px}.two>div{flex:1}p{margin:0}
</style></head><body>
<h1>${esc(M.name)}</h1><div class="hl">${esc(a.headline)}</div>
<div class="ct">${esc(c.location)} · ${esc(c.phone)} · ${esc(c.email)} · ${esc(c.linkedin)}</div>
<h2>Profile</h2><p>${esc(a.summary)}</p><p style="margin-top:4px;color:#44505f">${esc(M.availability)}</p>
<h2>Key skills for this role</h2><div class="sk">${a.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
<h2>Experience</h2>${roles}<h2>Earlier experience</h2><ul class="early">${earlier}</ul>
<h2>Certifications</h2><p>${M.certifications.map(esc).join(' · ')}</p>
<div class="two"><div><h2>Education</h2><p>${M.education.map(esc).join(' · ')}</p></div><div><h2>Languages</h2><p>${esc(M.languages)}</p></div></div>
</body></html>`;
}
const safe = (s) => String(s || 'company').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
return apps.map((a) => ({
  json: { ...a, cvFile: `Ahmad-Bilal-CV-${safe(a.company)}.pdf` },
  binary: { data: { data: Buffer.from(html(a)).toString('base64'), mimeType: 'text/html', fileName: 'index.html', fileExtension: 'html' } },
}));
