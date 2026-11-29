// New jobs → Telegram (one message with the CV and buttons, then the proposal under it)
const S = $('Settings').first().json;
const out = $input.all().filter((i) => !i.json.forEmail);
const base = S.n8nUrl.replace(/\/+$/, '') + '/webhook/job-hunter';
return out.map((it, n) => {
  const a = it.json;
  const link = (act) => `${base}?a=${act}&id=${encodeURIComponent(a.id)}&k=${a.token}`;
  const sar = a.est_sar ? `~${Number(a.est_sar).toLocaleString('en-US')} SAR/month` : 'pay not stated';
  const cap = [
    `#${n + 1}  ⭐ ${a.fit_score}/10  ${a.title}`,
    `🏢 ${a.company || '?'} · ${a.source}${a.linkedin && !/linkedin/i.test(a.source) ? ' (LinkedIn)' : ''}`,
    `💰 ${sar} · ${a.contract_type || 'type unclear'} · ${a.region_fit || ''}`,
    `📍 ${a.location || 'Remote'}`,
    a.contact_email ? `✉️ ${a.contact_email} → "Send application" emails your CV + proposal` : '✉️ No email in the post → "Open job", attach this CV, paste the proposal below',
    a.why ? `💡 ${a.why}` : '',
    a.matched?.length ? `✅ ${a.matched.slice(0, 6).join(', ')}` : '',
    a.missing?.length ? `➕ Not in your CV: ${a.missing.slice(0, 5).join(', ')}` : '',
    ...(a.warn || []),
    a.cvIsPdf ? '' : '(CV as HTML: open it and Print → Save as PDF. Install Gotenberg for PDFs.)',
  ].filter(Boolean).join('\n').slice(0, 1000);
  const prop = `✍️ Proposal #${n + 1} (${a.company || a.title})\nSubject: ${a.subject}\n\n${a.proposal}\n\n${(a.bullets || []).join('\n')}`.slice(0, 4000);
  return { json: { ...a, caption: cap, proposalMsg: prop, uSend: link('send'), uApplied: link('applied'), uReply: link('reply'), uSkip: link('skip'),
    uJob: /^https?:\/\//.test(a.url) ? a.url : base }, binary: it.binary };
});
