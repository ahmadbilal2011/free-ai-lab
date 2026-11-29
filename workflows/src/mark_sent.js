// Email sent (or failed): remember it and tell you on Telegram
const sd = $getWorkflowStaticData('global'); sd.apps = sd.apps || {};
return $input.all().map((it, i) => {
  const a = $('To email').all()[i].json;
  const ok = !it.json.error;
  if (sd.apps[a.id]) { sd.apps[a.id].status = ok ? 'sent' : 'new'; sd.apps[a.id].updated = new Date().toISOString(); if (ok) sd.apps[a.id].sentAt = new Date().toISOString(); }
  return { json: { text: ok ? `✅ Sent: ${a.title} at ${a.company || '?'} → ${a.contact_email}\nTap "Got a reply" on that job when they answer.`
                            : `❌ Email to ${a.contact_email} failed: ${String(it.json.error?.message || it.json.error).slice(0, 200)}\nCheck the SMTP credential, then tap "Send application" again.` } };
});
