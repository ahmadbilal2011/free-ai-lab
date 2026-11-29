// A job you pasted in the form (LinkedIn, Upwork, anywhere): straight to scoring
const s = $input.first().json;
if (s.mode !== 'paste' || !s.pastedJob) return [];
if (s.pastedJob.description.length < 80) throw new Error('Paste the full job description (at least a few lines).');
return [{ json: s.pastedJob }];
