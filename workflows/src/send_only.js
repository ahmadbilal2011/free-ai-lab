// Only "Send application" with an email address continues to the email
const j = $input.first().json;
return j.send ? [{ json: { app: j.app } }] : [];
