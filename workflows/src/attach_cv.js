// Use the PDF from Gotenberg; if it isn't installed or failed, send the CV as an HTML file instead.
const built = $('Build CV').all();
return $input.all().map((it, i) => {
  const base = built[i];
  const pdf = it.binary && Object.values(it.binary).find((b) => /pdf/i.test(b.mimeType || '') || /\.pdf$/i.test(b.fileName || ''));
  const file = pdf ? { ...pdf, fileName: base.json.cvFile, mimeType: 'application/pdf', fileExtension: 'pdf' }
                   : { ...base.binary.data, fileName: base.json.cvFile.replace(/\.pdf$/, '.html') };
  return { json: { ...base.json, cvIsPdf: !!pdf }, binary: { data: file } };
});
