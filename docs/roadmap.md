# Course roadmap: learn n8n by building a Job Hunter, at $0

**The goal:** learn **n8n** properly, one step at a time, by building one real project: a **Job Hunter** that finds up to 50 remote contract jobs a day, scores them with free AI against my profile, writes tailored proposals, and sends them after I tap **Apply** on Telegram.

Design choices: [decisions.md](decisions.md). The scoring and proposal prompt: [prompts/job-fit-and-proposal.md](../prompts/job-fit-and-proposal.md).

Rules for the whole course:

- **$0, no credit card.** Any provider that starts asking for one is dropped.
- **Public only behind locks.** n8n and Bifrost are published through Apache (HTTPS, own login, fail2ban); app ports stay private.
- **Allowed sources only.** Job boards' own public APIs and feeds, with a link back to each listing. No scraping of sites that forbid it (LinkedIn, Upwork): those posts are pasted into a form.
- **Nothing is sent without my Apply.** At most 50 a day, so my email address stays trusted.
- **No invented facts.** The AI uses only the job post and my real profile and results.
- **Secrets never touch GitHub.** Keys live in `.env` files or in n8n credentials.
- **One idea per lesson**, each ending with a check that proves it works.

---

## Part 1 — Foundation (done)

| # | Lesson | What I get |
|---|---|---|
| 00 | **The plan** | The whole picture before touching anything |
| 01 | **Create the Oracle VM** (one Cloud Shell command) | An Always Free Arm server |
| 02 | **Secure the server** | Key-only SSH, automatic updates, fail2ban, swap |
| 03 | **Docker** | Every app in its own container |
| 04 | **Tailscale** (optional, not used now) | A private network for my devices |
| 05 | **Bifrost**: free AI models in a web page | One address for many free models, with fallback |
| 06 | **n8n online and safe** | n8n at its own HTTPS name, owner login + 2FA |
| 07 | **A Telegram AI bot** (text and voice) | Built early; its Telegram credential is reused in n8n 09 |
| 08 | **Backups** | Nightly zip of everything in /data/backups |

## Part 2 — The n8n track: the Job Hunter

| # | Lesson | Job Hunter piece you build | Status |
|---|---|---|---|
| n8n 01 | [Your first workflow](../lessons/n8n/01-first-workflow.md): trigger, nodes, items, data views, executions | 3 sample jobs flowing through a workflow | ✅ Written |
| n8n 02 | [Data and expressions](../lessons/n8n/02-data-and-expressions.md): `{{ }}`, `$json`, `.round()`, `.format()`, `$now` | Hourly rate → SAR/month, apply/skip, email subject | ✅ Written |
| n8n 03 | Triggers: Schedule, Form, Webhook; what **Publish** does | Search every morning; a form where you paste any job (LinkedIn, Upwork…) | ⬜ |
| n8n 04 | HTTP Request: calling free job APIs | Live remote jobs from Himalayas, Jobicy, RemoteOK, Remotive | ⬜ |
| n8n 05 | Many items: one shape, Merge, Remove Duplicates, Limit | All boards in one clean list, max 50 a day | ⬜ |
| n8n 06 | Logic: Filter, If, Switch | Keep only remote Linux / Kubernetes / cloud / DevOps contract roles | ⬜ |
| n8n 07 | AI: Basic LLM Chain + Structured Output Parser, through Bifrost | **Your prompt**: fit score, region, SAR/month, proposal, 3 bullets | ⬜ |
| n8n 08 | Storing data: n8n Data tables | Remember every job seen, its score and status; never twice | ⬜ |
| n8n 09 | Telegram with buttons | Morning digest of the best jobs: **Apply / Skip** on each | ⬜ |
| n8n 10 | Gmail | On **Apply**: email with your CV if the post has an email; otherwise the link + ready text to paste | ⬜ |
| n8n 11 | Code node | Clean HTML descriptions, salary text → numbers | ⬜ |
| n8n 12 | Errors and monitoring | A failed source or AI error tells you on Telegram; the rest keeps going | ⬜ |
| n8n 13 | Sub-workflows and good habits | Each source a reusable piece; export to GitHub; weekly report | ⬜ |

## Later

New goals, decided after the n8n track.
