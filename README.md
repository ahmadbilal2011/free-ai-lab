# free-ai-lab

Learn **n8n** step by step, at **$0**, on your own free server, by building one real project: a **Job Hunter**.

## Job Hunter (ready to import)

**[Lesson 09 — Job Hunter](lessons/09-job-hunter.md)**: one n8n workflow ([job-hunter.json](workflows/job-hunter.json)) that finds up to 50 new remote contract jobs a day (LinkedIn, Indeed, Glassdoor and many more boards first), scores them with free AI, builds a **tailored one-page CV (PDF)** and a proposal for each good one, and sends them to Telegram with **Send application / Open job / I applied / Got a reply / Skip** buttons. It learns from replies and tells you which skills employers keep asking for.

Plan: **[docs/roadmap.md](docs/roadmap.md)** · Why it's built this way: **[docs/decisions.md](docs/decisions.md)**

## What runs on the server

```
 🌐 Browser / 📱 Telegram ─► HTTPS (each app has its own name and login)
                                             ▼
 ☁️  Oracle VM (Ubuntu, Arm, 2 OCPU / 12 GB — Always Free, on 24/7)
      ├── Apache ........ the only public door (80/443): Let's Encrypt HTTPS, fail2ban on logins
      ├── Docker ........ every app in its own container (autoheal restarts frozen ones)
      ├── n8n ........... where I build workflows (owner login + 2FA)
      ├── Bifrost ....... AI switchboard: free AI models added in a web page, automatic fallback;
      │                   n8n reaches it privately at http://bifrost:8080/v1
      └── backups ....... nightly .zip in /data/backups (14 kept)
```

| Component | What it is | Cost |
|---|---|---|
| Oracle Cloud Always Free | The server | $0 within limits |
| Ubuntu, Docker, Apache | Operating system, containers, web front door | Free, open source |
| Let's Encrypt + sslip.io | HTTPS certificates and free names that point at the server | Free |
| Bifrost | AI switchboard with a web page and fallback | Free, open source (Apache 2.0) |
| Groq / Gemini / OpenRouter / Mistral / NVIDIA … | Cloud AI models | Free tiers, no credit card |
| n8n | Automation engine (self-hosted) | Free to self-host (fair-code licence) |
| Telegram Bot API | Chat with my workflows from the phone | Free |
| zip + systemd timer | Nightly backups on the server | Free |

## Lessons

**Part 1 — Foundation (the server)**

| # | Lesson | Status |
|---|---|---|
| 00 | [The plan: learn n8n on your own free server](lessons/00-concepts.md) | ✅ Written |
| 01 | [Create the Oracle VM safely](lessons/01-create-vm.md) | ✅ Tested |
| 02 | [Secure SSH access, updates and firewall](lessons/02-secure-server.md) | ✅ Tested |
| 03 | [Install and understand Docker](lessons/03-docker.md) | ✅ Tested |
| 04 | [Tailscale: a private network for your devices](lessons/04-tailscale.md) | ⏸ Optional, not used now |
| 05 | [The AI switchboard: free AI keys, added in a web page (Bifrost)](lessons/05-ai-switchboard.md) | ✅ Tested |
| 06 | [n8n online and safe](lessons/06-n8n.md) | ✅ Tested |
| 07 | [A Telegram AI bot: text and voice in and out](lessons/07-telegram-voice-bot.md) | ✅ Tested (built before the n8n track) |
| 08 | [Backups: nightly .zip files on the server](lessons/08-backups-monitoring.md) | ⚠️ Written, install pending |
| 09 | [**Job Hunter**: find remote contract jobs, tailored CV + proposal, apply from Telegram](lessons/09-job-hunter.md) · [job-hunter.json](workflows/job-hunter.json) | ⚠️ Written, logic tested; first run on the server pending |

**Part 2 — The n8n track: build the Job Hunter, one step at a time**

| # | Lesson | Job Hunter piece you build | Status |
|---|---|---|---|
| n8n 01 | [Your first workflow](lessons/n8n/01-first-workflow.md): trigger, nodes, items, data views, executions | 3 sample jobs flowing through a workflow | ✅ Written |
| n8n 02 | [Data and expressions](lessons/n8n/02-data-and-expressions.md): `{{ }}`, `$json`, `.round()`, `.format()`, `$now` | Hourly rate → SAR/month, apply/skip, email subject | ✅ Written |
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

Status: **Tested** = run for real and working · **Written** = ready to run · ⬜ = planned

Progress log: [PROGRESS.md](PROGRESS.md) · Removed lessons (Jarvis Live, OpenJarvis) remain only in the git history.

## Ground rules for this repo

- **No secrets ever**: no passwords, SSH private keys, API tokens or real IP addresses are committed.
- **Public only behind locks**: anything published gets HTTPS, its own login, fail2ban, and nothing else from the server is exposed.
- Every lesson explains **why** before **how**, and every step is checked before it's marked ✅ Tested.
- The terminal is only for installing or updating apps on the server. **Inside n8n, everything happens in its web UI.**
