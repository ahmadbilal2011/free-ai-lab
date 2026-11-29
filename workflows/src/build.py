import json, uuid, secrets, sys
J='workflows/src/'
code=lambda f: open(J+f).read()
nodes=[]; conns={}
def node(name, typ, ver, pos, params, **extra):
    n={"parameters":params,"id":str(uuid.uuid4()),"name":name,"type":typ,"typeVersion":ver,"position":pos}
    n.update(extra); nodes.append(n); return name
def link(a,b,out=0):
    conns.setdefault(a,{"main":[]})
    while len(conns[a]["main"])<=out: conns[a]["main"].append([])
    conns[a]["main"][out].append({"node":b,"type":"main","index":0})
def codeN(name,f,pos,**ex): return node(name,"n8n-nodes-base.code",2,pos,{"jsCode":code(f)},**ex)
SET="$('Settings').first().json"
form_path='job-hunter-form-'+secrets.token_hex(4)

node("How it works","n8n-nodes-base.stickyNote",1,[-460,-520],{"content":"## Job Hunter\n1. **Settings** (open it): your Telegram ID, n8n address, AI model, free API keys, and your **MASTER CV** (the only facts the AI may use).\n2. Every morning at 07:00 (and from the **form**): searches 13 job feeds, LinkedIn/Indeed/Glassdoor via JSearch first, keeps up to 50 new remote jobs that match your roles, scores them with AI.\n3. The best ones get a **tailored CV (PDF)** + **proposal** on Telegram, with buttons: Send application · Open job · I applied · Got a reply · Skip.\n4. **Got a reply** teaches the next proposals; the daily report lists skills employers ask for that your CV lacks.\n\nNothing is sent until you tap **Send application**.","height":420,"width":520,"color":5})
node("Every morning 07:00","n8n-nodes-base.scheduleTrigger",1.2,[-440,0],{"rule":{"interval":[{"field":"days","triggerAtHour":7}]}})
node("Job Hunter form","n8n-nodes-base.formTrigger",2.2,[-440,200],{"path":form_path,"formTitle":"Job Hunter","formDescription":"Search all job sites now, or paste one job (LinkedIn, Upwork, anywhere) to get a tailored CV and proposal on Telegram in a few minutes.",
 "formFields":{"values":[
   {"fieldLabel":"What do you want?","fieldType":"dropdown","fieldOptions":{"values":[{"option":"Search all job sites now"},{"option":"Score a job I paste (LinkedIn, Upwork, anywhere)"}]},"requiredField":True},
   {"fieldLabel":"Job title","fieldType":"text"},{"fieldLabel":"Company","fieldType":"text"},{"fieldLabel":"Job link","fieldType":"text"},
   {"fieldLabel":"Contact email (if any)","fieldType":"email"},{"fieldLabel":"Job description","fieldType":"textarea"}]},
 "options":{"respondWithOptions":{"values":{"formSubmittedText":"Got it. Results arrive on Telegram in a few minutes."}}}}, webhookId=str(uuid.uuid4()))
# a form-started workflow can't contain "Respond to Webhook", so the button link answers at once and the result goes to Telegram
node("Telegram button","n8n-nodes-base.webhook",2,[-440,420],{"httpMethod":"GET","path":"job-hunter","responseMode":"onReceived","options":{"responseData":'<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:18px system-ui;padding:28px;max-width:560px;margin:auto"><h2>Job Hunter</h2><p>✅ Got it. The result arrives on Telegram in a few seconds.</p><p style="color:#777;font-size:14px">You can close this page.</p></body>',"responseContentType":"text/html; charset=utf-8"}}, webhookId=str(uuid.uuid4()))
codeN("Settings","settings.js",[-200,200])
for t in ["Every morning 07:00","Job Hunter form","Telegram button"]: link(t,"Settings")
codeN("Searching?","only_search.js",[40,0]); link("Settings","Searching?")
codeN("Pasted job","pasted.js",[40,200]); link("Settings","Pasted job")
codeN("Button clicked","button.js",[40,640]); link("Settings","Button clicked")

def src(name,url,pos,headers=None):
    p={"url":url,"options":{"response":{"response":{"responseFormat":"text","outputPropertyName":"data"}},"timeout":30000}}
    if headers: p.update({"sendHeaders":True,"headerParameters":{"parameters":[{"name":k,"value":v} for k,v in headers]}})
    return node(name,"n8n-nodes-base.httpRequest",4.2,pos,p,executeOnce=True,alwaysOutputData=True,onError="continueRegularOutput")
JQ="Kubernetes OpenShift Linux cloud infrastructure contract remote"
JQ2="IT infrastructure manager OR DevOps lead OR SRE remote contract"
AZ="devops kubernetes openshift linux sre cloud infrastructure architect"
srcs=[
 ("JSearch: LinkedIn, Indeed, Glassdoor… (1)",f"=https://jsearch.p.rapidapi.com/search?query={{{{ encodeURIComponent('{JQ}') }}}}&page=1&num_pages=1&date_posted=3days&remote_jobs_only=true",[("x-rapidapi-key","={{ "+SET+".jsearchKey }}"),("x-rapidapi-host","jsearch.p.rapidapi.com")]),
 ("JSearch: LinkedIn, Indeed, Glassdoor… (2)",f"=https://jsearch.p.rapidapi.com/search?query={{{{ encodeURIComponent('{JQ2}') }}}}&page=1&num_pages=1&date_posted=3days&remote_jobs_only=true",[("x-rapidapi-key","={{ "+SET+".jsearchKey }}"),("x-rapidapi-host","jsearch.p.rapidapi.com")]),
]+[(f"Adzuna {n}",f"=https://api.adzuna.com/v1/api/jobs/{cc}/search/1?app_id={{{{ {SET}.adzunaAppId }}}}&app_key={{{{ {SET}.adzunaAppKey }}}}&results_per_page=50&max_days_old=3&sort_by=date&what=remote&what_or={{{{ encodeURIComponent('{AZ}') }}}}",None) for n,cc in [("UK","gb"),("USA","us"),("Australia","au")]]+[
 ("Himalayas (1)","https://himalayas.app/jobs/api/search?q=devops&sort=recent",None),
 ("Himalayas (2)","https://himalayas.app/jobs/api/search?q=infrastructure&sort=recent",None),
 ("Jobicy","https://jobicy.com/api/v2/remote-jobs?count=50&tag=devops",None),
 ("RemoteOK","https://remoteok.com/api?tag=devops",[("User-Agent","JobHunter/1.0 (personal job search; n8n)")]),
 ("Remotive","https://remotive.com/api/remote-jobs?category=devops&limit=100",None),
 ("Arbeitnow","https://www.arbeitnow.com/api/job-board-api",None),
 ("We Work Remotely","https://weworkremotely.com/categories/remote-devops-sysadmin-jobs.rss",None),
 ("Working Nomads","https://www.workingnomads.com/api/exposed_jobs/",None),
]
prev="Searching?"
for i,(n,u,h) in enumerate(srcs):
    src(n,u,[280+ (i%7)*220, -260 + (i//7)*180],h); link(prev,n); prev=n
codeN("Combine & clean","combine.js",[1840,0]); link(prev,"Combine & clean")
codeN("Jobs to score","jobs_only.js",[2080,0]); link("Combine & clean","Jobs to score"); link("Pasted job","Jobs to score")
codeN("Nothing new?","nothing_new.js",[2080,-200]); link("Combine & clean","Nothing new?")
def ai(name,pos,gap=4500):
    return node(name,"n8n-nodes-base.httpRequest",4.2,pos,{"method":"POST","url":"={{ "+SET+".aiUrl }}","authentication":"predefinedCredentialType","nodeCredentialType":"openAiApi",
      "sendBody":True,"specifyBody":"json","jsonBody":"={{ JSON.stringify($json.ai_request) }}",
      "options":{"batching":{"batch":{"batchSize":1,"batchInterval":gap}},"timeout":120000}},
      retryOnFail=True,maxTries=3,waitBetweenTries=5000,onError="continueRegularOutput",
      credentials={"openAiApi":{"id":"","name":"AI smart"}})
ai("Score job",[2320,0]); link("Jobs to score","Score job")
codeN("Pick best","pick_best.js",[2560,-80]); link("Score job","Pick best")
codeN("Daily report","report.js",[2560,200]); link("Score job","Daily report")
ai("Tailor CV + proposal",[2800,-80],8000); link("Pick best","Tailor CV + proposal")
codeN("Build CV","build_cv.js",[3040,-80]); link("Tailor CV + proposal","Build CV")
node("Make PDF","n8n-nodes-base.httpRequest",4.2,[3280,-80],{"method":"POST","url":"http://gotenberg:3000/forms/chromium/convert/html","sendBody":True,"contentType":"multipart-form-data",
  "bodyParameters":{"parameters":[{"parameterType":"formBinaryData","name":"files","inputDataFieldName":"data"},{"parameterType":"formData","name":"printBackground","value":"true"},{"parameterType":"formData","name":"preferCssPageSize","value":"true"}]},
  "options":{"response":{"response":{"responseFormat":"file","outputPropertyName":"pdf"}},"timeout":60000}},onError="continueRegularOutput")
link("Build CV","Make PDF")
codeN("Attach CV","attach_cv.js",[3520,-80]); link("Make PDF","Attach CV")
codeN("To Telegram","to_telegram.js",[3760,-180]); link("Attach CV","To Telegram")
codeN("To email","to_email.js",[3760,420]); link("Attach CV","To email")
TG={"telegramApi":{"id":"","name":"Telegram account"}}
chat="={{ "+SET+".telegramChatId }}"
node("Telegram: CV + buttons","n8n-nodes-base.telegram",1.2,[4000,-180],{"resource":"message","operation":"sendDocument","chatId":chat,"binaryData":True,"binaryPropertyName":"data",
  "replyMarkup":"inlineKeyboard","inlineKeyboard":{"rows":[
    {"row":{"buttons":[{"text":"✉️ Send application","additionalFields":{"url":"={{ $json.uSend }}"}},{"text":"🔗 Open job","additionalFields":{"url":"={{ $json.uJob }}"}}]}},
    {"row":{"buttons":[{"text":"✅ I applied","additionalFields":{"url":"={{ $json.uApplied }}"}},{"text":"💬 Got a reply","additionalFields":{"url":"={{ $json.uReply }}"}},{"text":"⏭ Skip","additionalFields":{"url":"={{ $json.uSkip }}"}}]}}]},
  "additionalFields":{"caption":"={{ $json.caption }}"}},credentials=TG,onError="continueRegularOutput")
link("To Telegram","Telegram: CV + buttons")
node("Telegram: proposal","n8n-nodes-base.telegram",1.2,[4240,-180],{"chatId":chat,"text":"={{ $('To Telegram').item.json.proposalMsg }}",
  "additionalFields":{"appendAttribution":False,"disable_web_page_preview":True,"reply_to_message_id":"={{ $json.result ? $json.result.message_id : undefined }}"}},credentials=TG,onError="continueRegularOutput")
link("Telegram: CV + buttons","Telegram: proposal")
node("Telegram: report","n8n-nodes-base.telegram",1.2,[2800,240],{"chatId":chat,"text":"={{ $json.text }}","additionalFields":{"appendAttribution":False,"disable_web_page_preview":True}},credentials=TG,onError="continueRegularOutput")
link("Nothing new?","Telegram: report"); link("Daily report","Telegram: report")
link("Button clicked","Telegram: report")
codeN("Send application?","send_only.js",[280,760]); link("Button clicked","Send application?")
link("Send application?","Build CV")
node("Send application email","n8n-nodes-base.emailSend",2.1,[4000,420],{"fromEmail":"={{ "+SET+".fromEmail }}","toEmail":"={{ $json.contact_email }}","subject":"={{ $json.subject }}","emailFormat":"text","text":"={{ $json.emailText }}",
  "options":{"attachments":"data","bccEmail":"={{ "+SET+".fromEmail }}"}},credentials={"smtp":{"id":"","name":"SMTP account"}},onError="continueRegularOutput")
link("To email","Send application email")
codeN("Mark sent","mark_sent.js",[4240,420]); link("Send application email","Mark sent")
link("Mark sent","Telegram: report")
wf={"name":"Job Hunter","nodes":nodes,"connections":conns,"settings":{"executionOrder":"v1","saveDataSuccessExecution":"all","timezone":"Asia/Riyadh","binaryMode":"separate"},"pinData":{}}
json.dump(wf,open(sys.argv[1],'w'),indent=1,ensure_ascii=False)
print(len(nodes),"nodes; form path",form_path)
