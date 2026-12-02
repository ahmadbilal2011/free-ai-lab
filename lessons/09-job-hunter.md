# Lesson 09 — Job Hunter: one n8n workflow, copy and paste

**Download:** [workflows/job-hunter.json](../workflows/job-hunter.json) (on GitHub: open it → **Download raw file**, the ↓ icon top right).
**Before you start:** Lessons 05 (Bifrost), 06 (n8n) and 07 (Telegram bot) are done.

Every day at 07:00 and 15:00 (or whenever you press the form), it:

1. Searches **26 job feeds**. **LinkedIn first** (LinkedIn posts via Tavily/Serper, plus Easy Apply buttons), plus Indeed, Glassdoor, ZipRecruiter and many more through JSearch (Google for Jobs), Adzuna (UK, USA, Australia), Himalayas, Jobicy, RemoteOK, Remotive, Arbeitnow, We Work Remotely and Working Nomads. That's well over 50 job sites, all through their allowed free APIs and feeds.
2. Keeps up to **50 new remote jobs** that match your roles (Linux, Kubernetes/OpenShift, cloud, DevOps/SRE, infrastructure, IT manager/lead), without duplicates or jobs seen before.
3. **Scores** each one with AI (fit 1–10, contract type, region, SAR/month, contact email).
4. For the best ones (score 6+, up to 15 a day): a **tailored one-page CV (PDF)** built only from your master CV, plus a **120–160 word proposal**, sent to Telegram with buttons:
   `✉️ Send application` · `🔗 Open job` · `✅ I applied` · `💬 Got a reply` · `⏭ Skip`
5. **Learns:** proposals that got a reply guide the next ones, and the daily report lists skills employers keep asking for that your CV lacks, so you can add the true ones.

The **form** also takes any job you paste (from LinkedIn, Upwork, anywhere) and returns its CV and proposal.

**Applications are always as an employee** (full-time or fixed-term contract). The AI is told never to mention your own companies or partnership, B2B, C2C, retainer, agency or freelance work, and a final filter removes any sentence with those words before an email is sent.

Nothing is sent until you tap **Send application**, or paste a post to the bot with **apply for this job** as the last line (see Daily use). It only works when the post has an email address. Otherwise you open the job, attach the CV and paste the proposal yourself; job sites don't allow bots to fill their forms.

---

## Setup (about 20 minutes, once)

**CV headline:** every CV starts with the job's own title from the post, then its main tools that are really in your CV, e.g. *Senior Platform Engineer | GKE · Kubernetes · Prometheus · Grafana · RHEL*.

**1. PDF CVs.** Nothing to install: each CV is turned into a PDF through Google Docs with your Google Drive login (steps *CV for Google Docs → CV to Google Doc → Export PDF → Delete temp doc*). Font: Calibri 11 pt, dark text, about 2 pages.

**2. Free keys for LinkedIn / Indeed / Glassdoor and Adzuna.** Optional, but strongly recommended: without them you only get the remote boards.

| Key | Where | Free limit |
|---|---|---|
| JSearch (`jsearchKey`) | rapidapi.com → search **JSearch** → **Subscribe** → Basic (free) → copy `X-RapidAPI-Key` | 200 requests/month (the workflow uses 2 a day) |
| Adzuna (`adzunaAppId`, `adzunaAppKey`) | developer.adzuna.com → Register → your app_id and app_key | 250 requests/day (uses 3) |

**3. Email for sending applications.** n8n → **Credentials → Add → SMTP**:

| Option | Host / Port / SSL | User / Password |
|---|---|---|
| Gmail | `smtp.gmail.com` / 465 / on | your Gmail / an **App Password** (Google account → Security → 2-Step Verification → App passwords) |
| Your Elifai mailbox | from cPanel → Email Accounts → *Connect Devices* (usually `mail.elifai.pk` / 465 / on) | the full address / its password |

**4. Import.** Download [`job-hunter.json`](../workflows/job-hunter.json) → n8n → **Create workflow** → **⋯ → Import from File**.

**5. Connect credentials** (open each node, choose the credential):

| Node | Credential |
|---|---|
| **Score job**, **Tailor CV + proposal** | your OpenAI-type credential for Bifrost (`AI smart`, Lesson 06) |
| **Telegram: CV + buttons**, **Telegram: proposal**, **Telegram: report** | your Telegram bot (Lesson 07) |
| **Send application email** | the SMTP credential from step 3 |

**6. Open the node "Settings"** and fill the top:

- `telegramChatId` (the number from your *Only me* node), `fromEmail` (same address as the SMTP credential), the keys from step 2.
- Check `n8nUrl` is your n8n address.
- Read **MASTER**: these are the only facts the AI may use. If you really have Terraform, Argo CD, Helm, Wazuh, OpenShift EX280 or real results (numbers), add them: they're not in your current CVs, so the AI won't claim them.

**7. Save → Publish.**

**8. First run:** open the node **Job Hunter form** → copy the **Production URL** → open it in your browser → choose *Search all job sites now* → **Submit**. Within a few minutes Telegram shows the CVs, proposals and the daily report.

> Use the form (or wait for 07:00), not the editor's **Execute workflow** button. Editor test runs don't save the job memory, so the Telegram buttons would answer "link not valid".

## Daily use

- **Job has an email:** check the CV and proposal → **Send application**. You get "✅ Sent" on Telegram, with a copy in your inbox (BCC).
- **No email (LinkedIn, most boards):** **Open job** → attach the CV from Telegram → paste the proposal → **I applied**.
- **You found a job yourself (LinkedIn post, WhatsApp group, any site) and it has an email:** copy the whole post, paste it to the bot, and add one last line:

  ```
  apply for this job
  ```

  The bot answers at once with **📨 Applying by email to …**. About 1–2 minutes later you get the tailored CV and proposal card, the email goes out (CV attached, copy to your live.com inbox by BCC), you get **✅ Sent**, and the sheet row turns *sent*. The email subject is always short: **Job Application: <role>** (e.g. *Job Application: Senior Cloud Architect*); the AI picks the role name from the post, never a sentence from it. These also work: `apply to this job by email`, `apply for it`, `please apply for this job`.
  - No email in the post: the bot says so and still sends you the CV and proposal to apply yourself. Nothing is emailed.
  - Without the last line, a pasted post only gets the CV and proposal. Nothing is sent until you tap **Send application** or write `apply N`.
  - The command must be **your own last line**. "How to apply for this job: …" inside the post doesn't trigger it. If a post you copied happens to end with an "Apply for this job" button text, delete that line before you send it.
- **They answer:** tap **Got a reply**. That's what teaches the next proposals.
- **Change the numbers** in Settings: `maxJobs` (default 50), `maxTailored` (15), `minScore` (6).

## Job sites other than LinkedIn: how they're connected

Every free job site is one **HTTP Request** node. No login, no key, no scraping: these sites publish their jobs as an open API (JSON) or an RSS feed for exactly this use.

### The pattern (same for every site)

Each source node has these settings. Copy them when you add a new site:

| Setting | Value | Why |
|---|---|---|
| Method | `GET` | We only read |
| URL | the site's feed (table below) | |
| Options → Response → Response Format | **Text**, Put Output in Field: `data` | **Combine & clean** reads JSON *and* RSS from the same field |
| Options → Timeout | `30000` | A slow site can't hold up the run |
| Settings → **Execute Once** | on | One call per search, not one per item |
| Settings → **Always Output Data** | on | An empty site doesn't stop the chain |
| Settings → **On Error** | *Continue* | A broken site shows `✗` in the report, the rest still work |

The source nodes are linked **one after another** (Searching? → LinkedIn posts → Himalayas → Jobicy → … → Combine & clean). **Combine & clean** then reads every source by its node name, turns each one into the same fields (title, company, link, description, location, salary, date), and removes jobs that aren't remote, aren't your roles, are duplicates, or you've already seen.

### The sites in your workflow

| Site | URL in the node | Change this to search other roles | Notes |
|---|---|---|---|
| **Himalayas** ×5 | `https://himalayas.app/jobs/api/search?q=linux&sort=recent` | `q=` → `sysadmin`, `cloud engineer`, `devops`, `infrastructure` | Remote only. Best source for senior roles |
| **Jobicy** ×4 | `https://jobicy.com/api/v2/remote-jobs?count=50&tag=devops` | `tag=` → `linux`, `sysadmin`, `cloud` | Remote only. Max 50 per call. Their rules ask for a few calls a day, not every minute |
| **RemoteOK** ×4 | `https://remoteok.com/api?tag=devops` | `tag=` → `sysadmin`, `linux`, `cloud` | Needs header `User-Agent` (any name, e.g. `JobHunter/1.0`). First row is a legal notice: Combine skips it |
| **Remotive** | `https://remotive.com/api/remote-jobs?category=devops&limit=100` | `category=` (e.g. `devops`, `software-dev`) | Max about 4 calls a day: keep it to the 07:00 and 15:00 runs |
| **Arbeitnow** | `https://www.arbeitnow.com/api/job-board-api` | none (returns the newest jobs) | Mostly Europe, mixed remote/office: Combine keeps only remote |
| **We Work Remotely** | `https://weworkremotely.com/categories/remote-devops-sysadmin-jobs.rss` | another category's `.rss` link from their site | RSS, not JSON: Combine reads it automatically |
| **Working Nomads** | `https://www.workingnomads.com/api/exposed_jobs/` | none | Remote only |
| **JSearch** ×2 *(key)* | `https://jsearch.p.rapidapi.com/search?query=…&date_posted=3days&remote_jobs_only=true` | `query=` | LinkedIn, Indeed, Glassdoor via Google Jobs. Headers `x-rapidapi-key`, `x-rapidapi-host` |
| **Adzuna** ×3 *(key)* | `https://api.adzuna.com/v1/api/jobs/gb/search/1?app_id=…&app_key=…&what_or=…` | `gb` → `us`, `au`; `what_or=` words | UK, USA, Australia job boards |

All of these are free. Only JSearch and Adzuna need a free key (Setup step 2); without it they show `✗ 401/400` in the report and everything else still works.

### Test one site by itself

1. Open the node (e.g. **Jobicy**) → **Execute step**.
2. The output shows one item with a long `data` text. That's the raw feed.
3. If you see `error` instead: check the URL in your browser first. If the browser shows jobs, the node settings are wrong; if the browser shows an error, the site is down or changed its URL.

### Add a new site (example: Jobicy for "network")

1. Right-click **Jobicy (4)** → **Duplicate**. Rename it, e.g. `Jobicy (5)`.
2. Change the URL to `https://jobicy.com/api/v2/remote-jobs?count=50&tag=network`.
3. Put it in the chain: drag its input from the node before Combine & clean, and its output into **Combine & clean** (the same way the other sources are linked).
4. Open **Combine & clean** → at the top, add `'Jobicy (5)'` to the `SOURCES` list. **The name must match the node name exactly**, or the node is ignored.
5. Save → Publish → send `search` to the bot. The report shows a new line `Jobicy (5): N`.

Any site with a JSON list of jobs (fields like `title`/`position`, `url`/`link`, `company`, `description`) or an RSS feed works the same way: Combine & clean finds the job list and the fields by itself. If a new site's jobs show `0` but the raw `data` has jobs, its fields have unusual names: add them to the `pick(…)` lists in Combine & clean (e.g. `'jobTitle'` next to `'title'`).

### Rules to keep

- **Don't call a site more often than the schedule** (07:00 and 15:00, plus your manual `search`). Free APIs block you if you poll every few minutes.
- **Keep the link back:** every job card opens the original post on the site it came from. RemoteOK and Remotive ask for that in return for their free API.
- **Sites without an API** (Indeed, Glassdoor, LinkedIn job pages) aren't scraped. They come in through JSearch (key), the LinkedIn post search (Tavily/Serper), and the Easy Apply buttons.

## If something goes wrong

| Problem | Fix |
|---|---|
| Report says `JSearch …: ✗ 401` / `Adzuna …: ✗ 400` | Key missing or wrong in Settings (other boards still work) |
| CVs arrive as `.html` | The Google Docs conversion failed (Drive credential expired or Drive API off): reconnect the **Google Drive account** credential |
| `AI errors: N` in the report | Free-tier limit or wrong model name: change `aiModel` / `tailorModel` in Settings (Gemini Flash-Lite has the biggest free allowance; Groq gpt-oss-120b allows only a few long requests a minute), or lower `maxJobs`. Failed jobs are retried the next run |
| Every job gets the **same CV** (caption says *AI tailoring failed: master CV used*) | The tailoring model is busy (Gemini "high demand") or out of free quota. The workflow asks Bifrost to fall back to `aiModel` automatically (`fallbacks` in **Pick best**); you can add more models in Settings, e.g. `tailorFallbacks: ['groq/openai/gpt-oss-120b']`. Paste the job again to get a tailored CV |
| AI answers aren't JSON | Set `jsonMode: false` in Settings if your model rejects `response_format` |
| Buttons say "link not valid" | That run was an editor test; run from the form or the schedule |
| "Send application" → email failed | Check the SMTP credential; tap the button again |
| A caption says ⚠️ *number not in your CV* | The AI wrote a number you never gave it: fix the proposal before sending |
