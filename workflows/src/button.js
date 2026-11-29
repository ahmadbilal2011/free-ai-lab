// A button in Telegram was tapped: check it, update the application, answer on Telegram.
if ($('Settings').first().json.mode !== 'button') return [];
const q = $('Settings').first().json.query || {};
const sd = $getWorkflowStaticData('global'); sd.apps = sd.apps || {};
const app = sd.apps[q.id];
const page = (msg) => `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;padding:28px;max-width:560px;margin:auto"><h2 style="margin-top:0">Job Hunter</h2><p>${msg}</p><p style="color:#777;font-size:14px">You can close this page.</p></body>`;
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
if (!app || app.token !== q.k) return [{ json: { text: '🔘 This button link is not valid (or the job is older than the last 400 kept).', send: false } }];
const what = `<b>${esc(app.title)}</b> at ${esc(app.company || '?')}`;
const now = new Date().toISOString();
let msg, send = false;
switch (q.a) {
  case 'send':
    if (!app.contact_email) msg = `No email address is written in this post, so nothing was sent.<br>Open the job, attach the CV from Telegram and paste the proposal. Then tap <b>I applied</b>.`;
    else if (app.status === 'sent' || app.status === 'sending') msg = `Already ${app.status} to ${esc(app.contact_email)} for ${what}.`;
    else { send = true; app.status = 'sending'; msg = `Sending your CV and proposal for ${what} to ${esc(app.contact_email)}… You'll get a confirmation on Telegram.`; }
    break;
  case 'applied': app.status = 'applied'; msg = `Marked as applied: ${what}. Tap <b>Got a reply</b> when they answer: that teaches the next proposals.`; break;
  case 'reply': app.status = 'reply'; msg = `🎉 Noted: ${what} replied. Future proposals will learn from this one.`; break;
  case 'skip': app.status = 'skipped'; msg = `Skipped: ${what}.`; break;
  default: msg = 'Unknown button.';
}
app.updated = now; sd.apps[app.id] = app;
return [{ json: { text: '🔘 ' + msg.replace(/<br>/g, '\n').replace(/<[^>]+>/g, ''), send, app } }];
