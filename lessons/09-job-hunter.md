# Lesson 09 — Job Hunter: one n8n workflow, copy and paste

**Download:** [workflows/job-hunter.json](../workflows/job-hunter.json) (on GitHub: open it → **Download raw file**, the ↓ icon top right).
**Before you start:** Lessons 05 (Bifrost), 06 (n8n) and 07 (Telegram bot) are done.

Every morning at 07:00 (or whenever you press the form), it:

1. Searches **13 job feeds**. **LinkedIn first**, plus Indeed, Glassdoor, ZipRecruiter and many more through JSearch (Google for Jobs), Adzuna (UK, USA, Australia), Himalayas, Jobicy, RemoteOK, Remotive, Arbeitnow, We Work Remotely and Working Nomads. That's well over 50 job sites, all through their allowed free APIs and feeds.
2. Keeps up to **50 new remote jobs** that match your roles (Linux, Kubernetes/OpenShift, cloud, DevOps/SRE, infrastructure, IT manager/lead), without duplicates or jobs seen before.
3. **Scores** each one with AI (fit 1–10, contract type, region, SAR/month, contact email).
4. For the best ones (score 6+, up to 15 a day): a **tailored one-page CV (PDF)** built only from your master CV, plus a **120–160 word proposal**, sent to Telegram with buttons:
   `✉️ Send application` · `🔗 Open job` · `✅ I applied` · `💬 Got a reply` · `⏭ Skip`
5. **Learns:** proposals that got a reply guide the next ones, and the daily report lists skills employers keep asking for that your CV lacks, so you can add the true ones.

The **form** also takes any job you paste (from LinkedIn, Upwork, anywhere) and returns its CV and proposal.

Nothing is sent until you tap **Send application**. It only works when the post has an email address. Otherwise you open the job, attach the CV and paste the proposal yourself; job sites don't allow bots to fill their forms.

---

## Setup (about 20 minutes, once)

**1. PDF maker (on the server).** Optional: without it you get the CV as an HTML file.

```bash
curl -fsSLO https://raw.githubusercontent.com/ahmadbilal2011/free-ai-lab/main/scripts/install-gotenberg.sh
bash install-gotenberg.sh
```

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
- **They answer:** tap **Got a reply**. That's what teaches the next proposals.
- **Change the numbers** in Settings: `maxJobs` (default 50), `maxTailored` (15), `minScore` (6).

## If something goes wrong

| Problem | Fix |
|---|---|
| Report says `JSearch …: ✗ 401` / `Adzuna …: ✗ 400` | Key missing or wrong in Settings (other boards still work) |
| CVs arrive as `.html` | Gotenberg isn't installed or running: step 1 |
| `AI errors: N` in the report | Free-tier limit or wrong model name: change `aiModel` / `tailorModel` in Settings (Gemini Flash-Lite has the biggest free allowance; Groq gpt-oss-120b allows only a few long requests a minute), or lower `maxJobs`. Failed jobs are retried the next run |
| AI answers aren't JSON | Set `jsonMode: false` in Settings if your model rejects `response_format` |
| Buttons say "link not valid" | That run was an editor test; run from the form or the schedule |
| "Send application" → email failed | Check the SMTP credential; tap the button again |
| A caption says ⚠️ *number not in your CV* | The AI wrote a number you never gave it: fix the proposal before sending |
