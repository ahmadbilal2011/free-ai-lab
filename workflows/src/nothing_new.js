// Nothing new today? Say so on Telegram, with what each job board returned.
const j = $input.first().json;
if (!j.none) return [];
return [{ json: { text: `🔎 Job Hunter: no new matching remote jobs today (${j.found} listings checked).\n\n${j.report.join('\n')}` } }];
