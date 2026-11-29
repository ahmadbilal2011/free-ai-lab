// Read the AI scores, remember every job as seen, keep the best for a tailored CV + proposal.
const S = $('Settings').first().json;
let jobs; try { jobs = $('Jobs to score').all(); } catch { jobs = []; }
if (!jobs.length) { try { jobs = $('Pasted job').all(); } catch { jobs = []; } }
const parse = (t) => { const s = String(t || '').replace(/```(json)?/g, ''); const a = s.indexOf('{'), b = s.lastIndexOf('}'); return JSON.parse(s.slice(a, b + 1)); };
const sd = $getWorkflowStaticData('global'); sd.seen = sd.seen || {}; sd.apps = sd.apps || {};
const scored = $input.all().map((it, i) => {
  const job = jobs[i]?.json || {};
  let r = {};
  try { r = parse(it.json.choices?.[0]?.message?.content); } catch { r = { fit_score: 0, rejection_reason: it.json.error ? `AI error: ${String(it.json.error.message || it.json.error).slice(0, 120)}` : 'AI answer was not valid JSON' }; }
  const fit = Math.max(0, Math.min(10, Number(r.fit_score) || 0));
  const email = (r.contact_email && job.description && job.description.includes(r.contact_email)) ? r.contact_email : (job.contact_email || '');
  return { ...job, fit_score: fit, contract_type: r.contract_type || '', region_fit: r.region_fit || '', estimated_monthly_sar: Number(r.estimated_monthly_sar) || 0,
    contact_email: email, rejection_reason: r.rejection_reason || '', best_cv: ['cloud', 'infra', 'manager'].includes(r.best_cv) ? r.best_cv : 'cloud', why: r.why || '', ai_ok: !/^AI /.test(r.rejection_reason || '') };
});
const now = new Date().toISOString();
for (const j of scored) if (j.ai_ok && !j.pasted) { sd.seen[j.urlKey] = now; sd.seen[j.key] = now; }   // AI errors are retried tomorrow
const keys = Object.keys(sd.seen); if (keys.length > 6000) keys.sort((a, b) => sd.seen[a].localeCompare(sd.seen[b])).slice(0, keys.length - 6000).forEach((k) => delete sd.seen[k]);
sd.lastScores = scored.map((j) => ({ title: j.title, company: j.company, source: j.source, fit: j.fit_score, why: j.why || j.rejection_reason }));
// what worked before: proposals that got a reply teach the next ones
const apps = Object.values(sd.apps);
const winners = apps.filter((a) => a.status === 'reply').sort((a, b) => (b.updated || '').localeCompare(a.updated || '')).slice(0, 3)
  .map((a) => ({ role: a.title, proposal: a.proposal }));
const best = scored.filter((j) => j.pasted || (j.ai_ok && j.fit_score >= S.minScore))
  .sort((a, b) => (b.linkedin - a.linkedin) || (b.fit_score - a.fit_score) || (b.estimated_monthly_sar - a.estimated_monthly_sar))
  .slice(0, S.maxTailored);
const PROMPT = "You are an executive technical bid strategist and CV writer for Ahmad Bilal. You get one job posting, his MASTER CV (JSON) and, if any, proposals that got replies before.\n\nHARD RULES\n- Use only facts from MASTER CV and the posting. Never invent employers, dates, certifications, tools, team sizes or numbers. If a tool from the posting is not in MASTER CV, do not claim it: list it in missing_keywords.\n- Numbers about Ahmad may only be ones written in MASTER CV (e.g. 13+ years, team of 8, 14 branches, 1,050 seats).\n\nPROPOSAL (proposal_text): 120-160 words, zero fluff, no \"I hope this email finds you well\".\n- Hook: open with how Ahmad solves their specific infrastructure/cloud problem, citing 1-2 technologies or figures from their posting.\n- Authority: 13+ years leading enterprise Linux, Kubernetes/OpenShift and multi-cloud infrastructure; ready now as B2B/independent contractor (via ELIFAI / Sysnetrix Pvt Ltd or direct contract).\n- Close: propose a 15-minute technical scoping call and state immediate availability.\n- If proposals that got replies are given, reuse what made them work (tone, structure), not their wording.\n\nTAILORED CV\n- cv_variant: \"cloud\", \"infra\" or \"manager\", whichever fits the role best.\n- cv_headline: max 110 characters, built from MASTER headlines and the posting's role name.\n- cv_summary: 3-4 sentences, rewritten from MASTER summary toward this job's needs.\n- cv_skills: 12-16 items copied exactly from MASTER skills, most relevant to this job first.\n- role_bullets: for flint, hawasabah and detasad, 3-4 bullets each, rephrased from that role's MASTER facts, most relevant first, using the posting's vocabulary where it is truthful.\n- matched_keywords: up to 10 posting keywords Ahmad really has. missing_keywords: up to 8 posting keywords not in MASTER CV.\n\nReturn only this JSON, no ``` fences:\n{\"email_subject\":\"Senior Cloud & Linux Architect \u2014 Immediate Availability for <role>\",\"proposal_text\":\"\",\"tailored_bullets\":[\"\u2022 ...\",\"\u2022 ...\",\"\u2022 ...\"],\"cv_variant\":\"cloud\",\"cv_headline\":\"\",\"cv_summary\":\"\",\"cv_skills\":[],\"role_bullets\":{\"flint\":[],\"hawasabah\":[],\"detasad\":[]},\"matched_keywords\":[],\"missing_keywords\":[]}";
const M = S.master;
return best.map((j) => {
  const user = JSON.stringify({ job: { title: j.title, company: j.company, source: j.source, location: j.location, pay: j.salary, type: j.contract, description: String(j.description).slice(0, 6000) },
    master_cv: { headlines: M.headlines, summary: M.summary, skills: M.skills, roles: M.roles.slice(0, 3).map((r) => ({ key: r.key, company: r.company, dates: r.dates, facts: r.facts })), certifications: M.certifications, availability: M.availability },
    proposals_that_got_replies: winners });
  const req = { model: S.tailorModel || S.aiModel, temperature: 0.4, max_tokens: 2200, messages: [{ role: 'system', content: PROMPT }, { role: 'user', content: user }] };
  if (S.jsonMode) req.response_format = { type: 'json_object' };
  return { json: { ...j, ai_request: req } };
});
