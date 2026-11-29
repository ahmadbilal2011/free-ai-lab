// "Send application" tapped → email with the CV attached
return $input.all().filter((i) => i.json.forEmail).map((it) => {
  const a = it.json; const M = $('Settings').first().json.master; const c = M.contact;
  const text = `${a.proposal}\n\n${(a.bullets || []).join('\n')}\n\nBest regards,\nAhmad Bilal\n${c.phone} · ${c.email}\n${c.linkedin}\n\n(CV attached)`;
  return { json: { ...a, emailText: text }, binary: it.binary };
});
