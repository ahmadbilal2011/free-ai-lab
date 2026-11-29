// Searching? (the schedule and "Search all job sites now" go on; a pasted job takes the other path)
const s = $input.first().json;
return s.mode === 'search' ? [{ json: { startedAt: s.startedAt } }] : [];
