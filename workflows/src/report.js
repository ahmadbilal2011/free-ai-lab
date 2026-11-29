// Daily report: what was found, what scored well, and what your CV is missing (so you can improve it).
const S = $('Settings').first().json;
if (S.mode !== 'search') return [];
const sd = $getWorkflowStaticData('global');
let jobs = []; try { jobs = $('Jobs to score').all().map((i) => i.json); } catch {}
const parse = (t) => { try { const s = String(t || '').replace(/```(json)?/g, ''); return JSON.parse(s.slice(s.indexOf('{'), s.lastIndexOf('}') + 1)); } catch { return null; } };
const scores = $input.all().map((it, i) => ({ j: jobs[i] || {}, r: parse(it.json.choices?.[0]?.message?.content), err: it.json.error }));
const ok = scores.filter((s) => s.r);
const good = ok.filter((s) => Number(s.r.fit_score) >= S.minScore).length;
const errs = scores.length - ok.length;
const ls = sd.lastSearch || {};
const apps = Object.values(sd.apps || {});
const month = Date.now() - 30 * 864e5;
const recent = apps.filter((a) => Date.parse(a.created) > month);
const count = (arr) => Object.entries(arr.reduce((m, k) => (m[k] = (m[k] || 0) + 1, m), {})).sort((a, b) => b[1] - a[1]);
const missing = count(recent.flatMap((a) => (a.missing || []).map((k) => String(k).toLowerCase().trim())).filter(Boolean)).slice(0, 8);
const st = count(apps.map((a) => a.status));
const sent = apps.filter((a) => ['sent', 'applied', 'reply'].includes(a.status)).length;
const replies = apps.filter((a) => a.status === 'reply').length;
const text = [
  `🔎 Job Hunter — ${new Date().toLocaleDateString('en-GB', { timeZone: 'Asia/Riyadh', weekday: 'short', day: 'numeric', month: 'short' })}`,
  `Listings checked: ${ls.found ?? '?'} · new matching: ${scores.length} · scored ≥ ${S.minScore}: ${good}${errs ? ` · AI errors: ${errs} (retried tomorrow)` : ''}`,
  `CVs + proposals sent to you: ${Math.min(good, S.maxTailored)}${good > S.maxTailored ? ` (best ${S.maxTailored}; raise maxTailored in Settings for more)` : ''}`,
  '',
  `📈 So far: ${sent} applied · ${replies} replies${sent ? ` (${Math.round((replies / sent) * 100)}%)` : ''} · ${st.map(([k, v]) => `${k} ${v}`).join(', ')}`,
  missing.length ? `\n🧩 Employers keep asking for (not in your CV, last 30 days):\n${missing.map(([k, v]) => `• ${k} (${v})`).join('\n')}\nIf you have real experience with any, add it to MASTER in Settings: every future CV can use it.` : '',
  `\nBoards: ${(ls.report || []).join(' | ')}`,
].filter((x) => x !== '').join('\n');
return [{ json: { text: text.slice(0, 4000) } }];
