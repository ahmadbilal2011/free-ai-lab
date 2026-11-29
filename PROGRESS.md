# Progress log

Newest entries at the top.

## 2026-11-30 — Job Hunter workflow (copy and paste)

- `workflows/job-hunter.json` (40 nodes) + `workflows/JOB-HUNTER.md` (setup in 8 steps); `scripts/install-gotenberg.sh` for PDF CVs
- Sources: JSearch ×2 (LinkedIn, Indeed, Glassdoor… via Google for Jobs), Adzuna UK/US/AU, Himalayas ×2, Jobicy, RemoteOK, Remotive, Arbeitnow, We Work Remotely RSS, Working Nomads. Allowed APIs and feeds only; LinkedIn results first
- Tailored one-page CV per job from a MASTER CV built from the 4 CVs (no ID numbers); AI can only reorder and rephrase: unknown skills are dropped, bullets with invented numbers are replaced, proposals with unknown numbers are flagged
- Learning: "Got a reply" proposals are given to the AI as examples; the daily report lists missing keywords employers ask for
- Tested here: every Code node run in order with sample data from all 13 sources (incl. failures), fake AI answers (good, invented numbers, broken JSON), Gotenberg missing, all 5 buttons (bad token, double send, no email), next-day memory, the paste form. CV rendered to a one-page PDF with Chrome. Not yet run inside a real n8n
- Removed `prompts/` (the prompts now live in the workflow)

## 2026-11-29 — New goal: the Job Hunter

- The n8n track now builds one real project: a **Job Hunter** (find up to 50 remote contract jobs a day from free job-board APIs, score them with free AI, write proposals, send after **Apply** on Telegram)
- The SAR→PKR site is out of the course (no examples, no mentions in lessons); it only shares the server
- n8n 01 and n8n 02 use 3 sample remote jobs: hourly rate → SAR/month (×160 h ×3.75), apply/skip at 30,000 SAR, email subject, dates. Results checked against n8n's source (`round`, `format`) and real Luxon
- `prompts/job-fit-and-proposal.md`: the scoring and proposal prompt, plus rules against invented emails, pay and achievement numbers (a PROVEN RESULTS list to fill in)
- Free job sources checked: Himalayas, Jobicy, RemoteOK, Remotive (24 h delay, few calls a day), Arbeitnow, We Work Remotely RSS. LinkedIn / Upwork: no free allowed API, so they come in through a paste form

## 2026-11-20 — Clean-up: no Jarvis, learn n8n first

- Removed Jarvis Live and OpenJarvis from the course and repo (Lessons 09, 10, 14, 15, their scripts, the dashboard code, the agents workflow, images). They remain only in the git history
- `scripts/remove-jarvis.sh` removes Jarvis Live from the server (container, web page and certificate, fail2ban jail, folder; zipped copy kept in /data/backups) and unpublishes the *Jarvis agents* workflow
- Lessons 00–08 reworded without Jarvis; Lesson 07 renamed *A Telegram AI bot*. Internal names `~/lab/jarvis` (n8n's folder) and the `jarvis` Docker network are kept so nothing on the server breaks
- New plan: **the n8n track**, 14 step-by-step lessons; **n8n 01 — Your first workflow** written

## 2026-11-20 — Lesson 10: first agent (Reminders)

- Lessons reordered: agents come first (Part 3, Lessons 10–13); the laptop part moved to Lessons 14–18
- **Reminders agent** in the *Jarvis agents* workflow: add / list / cancel, delivered every minute to Telegram and spoken on Jarvis Live
- Jarvis Live now gives its brain the current time and each agent's task format and ask-first actions; alerts are read aloud in *My AI models* mode too
- Telegram bot gets the same agent as an HTTP Request tool
- Tested locally: agent code (add, list, cancel, past time, bad input, delivery) and the full dashboard → n8n → reply → alert path with stand-ins
- First try on the server: Jarvis said the skill "arrives in an upcoming lesson" (it saw no agents). Lesson reordered (update Jarvis Live → n8n → **check**), new `10-check-agents.sh` tests each link and prints the fix; agent changes now restart the conversation
- The n8n part was still manual (import, credentials, publish). New `10-install-agents.sh` does it with n8n's own CLI: secret credential, Telegram ID from *Only me*, unpublish old, import, publish, restart, checks. Tested against a simulated n8n container

## 2026-11-20 — Jarvis: AI providers you add yourself

- New **AI providers** screen on the dashboard: add, edit, delete and test any provider (Groq, Gemini, OpenRouter, NVIDIA, Mistral, Bifrost, any OpenAI-compatible), fetch or type its models, and order models across providers
- Bifrost is optional now; the installer no longer asks for its key (an existing Bifrost key is carried over automatically)
- Tested locally: two providers added through the screen, wrong key shows HTTP 401, first model out of quota → second provider answered

## 2026-11-20 — Models dialog; Bifrost "Forbidden" fix

- Bifrost page showed Forbidden: the setup lock was on the Cloud Shell IP. Now: once the admin login exists the page is open (Bifrost login only); before that, a private unlock link works from any network
- Dashboard **Models**: pick any number of Bifrost models in order; Jarvis falls back down the list (tested locally with a model out of quota)

## 2026-11-20 — Jarvis thinks with Bifrost

- Brain switch on the dashboard: **Bifrost** (default, your free models; type or speak, replies read aloud) or **Gemini Live** (voice calls). Both use the agents from n8n
- Tested locally with stand-in Bifrost and n8n: plain answers, and an answer that called an n8n agent. Pending: install and first run on the server

## 2026-11-20 — Jarvis Live: AI sentinel avatar, agents only from n8n

- Avatar is now an original **AI sentinel** (no face). Dashboard ships with **no agents**: it shows "n8n connected · no agents yet" and Jarvis talks without pretending to act
- Agents come from the n8n workflow **Jarvis agents** (import file in the repo); each upcoming lesson adds one there and it appears on the globe by itself
- Tested locally: empty state, agents appearing when n8n lists them, refusal of unknown agents, phone + desktop. Pending: install and first run on the server

## 2026-11-20 — Jarvis Live: digital twin, globe, working agents

- Avatar is now a holographic **digital twin** (no photo); center panel is a **globe** with your server and the agent ring
- Agents do real work: **Web Scout** (web search + reading + sources), **Writer**, **Analyst**, **Planner** on free models via Bifrost; **Messenger** via an importable n8n workflow; System Monitor built in
- Tested locally with stand-in Bifrost/n8n: six agents in parallel, results returned, alerts, desktop + phone. Pending: install and first run on the server

## 2026-11-20 — Jarvis Live rebuilt as the holographic dashboard

- [Lesson 09](lessons/09-jarvis-live.md) rewritten to the new spec: HUD with System Integrity, Agents, Multi-Agent Operations graph, Task Timeline, animated avatar (your photo), Live Command Log, voice + text bar
- Orchestrator Gemini Live (free) with `ask_agent` → n8n agents; built-in System Monitor with proactive alerts; n8n can push events
- Tested locally in a headless browser: sign-in, metrics, parallel agents in graph/timeline, alerts, avatar upload, desktop and phone layouts. Pending: install and first voice call on the server

## 2026-11-20 — Jarvis Live built (first call pending)

- New: [Lesson 09 — Jarvis Live](lessons/09-jarvis-live.md): page at `live-<ip>.sslip.io` (password, HTTPS, fail2ban), one-time Gemini Live tokens, voice straight to Google, tools through an n8n webhook with a secret (`send_to_telegram`, `run_skill`)
- Tested locally: login, forged cookies refused, unknown tools refused, tool calls reach n8n with the secret. Not yet tested: a real call on the server
- Backups: restore test fixed (it checked folders left out on purpose)

## 2026-11-20 — Backups changed to local .zip files

- Decided: no bucket storage; nightly `.zip` in `/data/backups` on the server, newest 14 kept, plus a copy on the laptop now and then — [Lesson 08](lessons/08-backups-monitoring.md)
- New commands: `lab-backup`, `lab-restore-test`, `lab-restore <zip>`, `lab-status`
- Next: run `08-install-backup.sh` on the server

## 2026-11-19 — Jarvis on Telegram with voice, built in n8n's web page; course updated

- ✅ Tested: typed and voice messages, only-me check, memory, spoken replies (ElevenLabs), and the free **Gemini listening backup** (ElevenLabs key switched off on purpose)
- Written, not yet tested: free **Gemini speaking backup** (Gemini TTS → WAV)
- Decided: real-time talk ("Jarvis Live") later, with the Gemini Live API and n8n workflows as its tools — [Lesson 09](lessons/09-jarvis-live.md)
- Repo cleaned: replaced lessons, scripts and stacks removed (they remain in git history); lessons renumbered 00–11 in the order they're done; Backups (08) is next

- Telegram Trigger (instant, no polling) → only-me check → voice notes heard by ElevenLabs Scribe → AI Agent via Bifrost with memory → text reply, plus a spoken reply for voice notes — [Lesson 07](lessons/07-telegram-jarvis-voice.md)
- Next: test the Gemini speaking backup, then pick: SAR→PKR rate alert, new SAR request alert, or morning summary

## 2026-11-18 — AI switchboard (Bifrost)

- Decided: free AI providers are added in a web page (Bifrost), and n8n uses them through one private address — [Lesson 05](lessons/05-ai-switchboard.md)
- LiteLLM retired (folder kept). n8n Assistant left off (needs a privileged sandbox)
- Next: install, add free providers, create quick/smart/code keys, connect n8n

## 2026-11-16 — n8n public, next to the SAR calculator

- The SAR→PKR calculator stays live on the same VM (Apache, 80/443), untouched
- Tailscale paused; n8n published through Apache on its own HTTPS name (sslip.io) — [Lesson 06](lessons/06-n8n.md)
- First try with an Apache password box kept re-prompting → removed; n8n redeployed fresh (`--fresh`), login created from the server (`--owner`) ✅ logged in
- Next: 2FA, free AI keys as n8n credentials, first workflows

## 2026-11-01 — Course v2: restart around one goal

- Wanted Jarvis to also **control my Windows PC** by voice. Tried Stanford's **OpenJarvis** on the laptop: the native Windows installer failed (I had **Python 3.15**; it needs 3.10–3.13, no numpy wheels for 3.14+), `winget` was missing, and the desktop app needed **Ollama** first
- Too many half-finished tries (OpenJarvis desktop + CLI, OpenClaw, Hermes) → clean slate on the laptop: every AI tool listed, each removal approved by me. Kept Python 3.13, Ollama + models, Gemini CLI. Old tools kept **API keys** in their own files → revoke keys from tools you remove
- Asked whether OpenJarvis alone is a complete Jarvis: **no** (no phone app; bots can't place phone calls; Gemini Pro / Claude Pro are subscriptions, not API keys)
- **Decision:** one Jarvis on two machines: the server is the always-on **brain and front door**, the laptop is the **hands** (OpenJarvis over Tailscale, thinking through the server's gateway). No ADB / phone control; maybe our own phone app later. See [docs/decisions.md](docs/decisions.md)
- **Restarted the course from Lesson 00** around that goal ([docs/roadmap.md](docs/roadmap.md)). Old lessons removed; what still holds (VM, security, Docker) carried over; Open WebUI dropped
- Added `scripts/wipe-apps.sh`: removes every app, data, key file, backup timer and Tailscale publication from the server; keeps Ubuntu, SSH hardening, Tailscale and the Docker engine. Shows everything first and needs `WIPE` typed
- New: [Lesson 00 — The plan](lessons/00-concepts.md), [Lesson 04 — Tailscale](lessons/04-tailscale.md) + [`04-install-tailscale.sh`](scripts/04-install-tailscale.sh) (publishes nothing), Lesson 11 — Prepare the Windows laptop + `11-check-laptop.ps1`
- `wipe-apps.sh` first asked for a password: it checked access with `sudo -v`, which prompts when *any* sudo rule needs a password (Ubuntu's `%sudo` rule), even though Oracle gives `ubuntu` `NOPASSWD`. Now it runs as root (`sudo bash wipe-apps.sh`) with no inner sudo calls. GitHub's raw cache served the old version for a few minutes → use a commit-pinned URL right after a fix
- Wrote Lesson 05 — Free AI API keys and `05-add-ai-key.sh`: tests each key hidden, asks a live model, and saves it to one private file (`~/lab/brain/.env`, mode 600) for the gateway. Fixes v1's mistake of keys typed into one app but not the gateway
- Wrote Lesson 06 — The AI gateway: one `brain` stack (LiteLLM + Ollama) on a shared `jarvis` network, model picker reused from v1 (now also an optional Gemini `general` alias kept out of the personal chains), fallback drill, and an `ask` command for the terminal. Tested the picker, the alias checks and `ask` against fake providers
- ✅ Ran Lessons 05 + 06 for real: 4 keys saved; picker chose Groq `gpt-oss-120b` (smart) / `gpt-oss-20b` (fast), NVIDIA and OpenRouter `nemotron-3-ultra-550b-a55b` as backups, Gemini `gemini-3.5-flash` for `general` (2.5 Flash models failed their test); private `llama3.2:3b` answered in 14 s; memory 4 GB used of 11
- Every alias said `FELL BACK` although nothing failed: newer LiteLLM returns the **alias** as the model name, so comparing names no longer works. Fixed: the test now reads LiteLLM's `x-litellm-attempted-fallbacks` header
- `ask: command not found` right after install: `~/.local/bin` only joins the PATH at login if it already exists → `source ~/.profile` once
- Wrote Lesson 07 — Backups and monitoring: v1's restic + healthchecks.io scripts adapted to `~/lab/brain`; n8n is the app paused during backups; restore test checks whatever exists on the server; new `lab-heartbeat` reads the private model from `.env`; the bucket script reuses the v1 bucket, offers to delete its unusable old backups and replaces the old access key
- Wrote Lesson 08 — n8n and `08-install-n8n.sh`: joins the `jarvis` network, private editor on Tailscale `:9443`, time zone from the server, only failed runs stored (Telegram polling will run thousands of times a day), checks it can reach the gateway; credential renamed `Jarvis brain`
- ✅ Ran Lesson 08: n8n 2.45.7 healthy, reaches the gateway, editor private on `:9443`. Two problems: the time zone came out `Etc/UTC` (the script only recognised `UTC`; fixed, default is now Asia/Riyadh) and I pasted the installer output, **encryption key included**, into a chat → started n8n fresh with a new key while it was still empty. The installer now says to delete the key line before sharing output
- ✅ Re-ran Lesson 06 with the fixed test: `smart`, `fast`, `private`, `general` all **OK** from their first choice, fallback drill OK, private model answered in 1 s (already loaded)
- Lesson 07: marked done on my side at first; `sudo lab-status` → `command not found` showed backups were **never installed** (still to do)
- Wrote Lesson 09 — Telegram: `09-install-telegram.sh` (later removed, see below) imported a ready-made polling workflow (template), finds my user ID from `/start`, removes old webhooks, links `Jarvis brain` and publishes. Memory of the last 10 exchanges, `/new` resets, strangers ignored. Couldn't run n8n in the build sandbox (npm blocked), so the Code steps were tested with Node.js and n8n's docs checked for 2.x changes: **"Active" is now "Publish"** (Lesson 08 updated)
- Lesson 09, first run: `No credential named 'Jarvis brain'` → I had typed the name into **Organization ID** instead of the credential's title (the connection test still passes, so it's easy to miss). Lesson 08 now points at the title; the installer lists the credentials it finds
- Asked: why set up Telegram from the shell? n8n already runs permanently in Docker; **everything inside n8n should happen in its UI**. Agreed: removed `09-install-telegram.sh`. Lesson 09 is now UI-only: Import from URL → token in one **Settings** node → pick the credential → Publish → `/start` tells me my user ID → set it → Publish. Old webhooks are removed automatically by the workflow. Rule from now on: shell only for installing/updating containers on the server
- ✅ Lesson 09 in the UI: imported, token in Settings, published; `/start` answered with my user ID → polling, sending and setup mode work for real
- Replies felt slow: checks every 30 s with a 20 s wait left gaps of up to 10 s. Now every 10 s with an 8 s wait: listening 80% of the time, typical reply 1–4 s. Truly instant needs a webhook = public door → no
- Wanted my **2 WhatsApp accounts** connected so Jarvis reads and replies to my chats. Compared: unofficial QR bridges (free, all chats, but break WhatsApp's terms: permanent bans) vs. the official Cloud API (Business numbers only, public webhook, no groups, per-message pricing). **Postponed**: later Jarvis will use the WhatsApp desktop app on my laptop (Part 4)
- Wrote Lesson 10 — Voice: `10-install-voice.sh` (server: ElevenLabs key, `listen` / `speak` aliases, voice service, Piper backups, round-trip test) and a new version of the Telegram workflow with a voice path, imported in the n8n UI. All Code steps tested with Node.js (text, Urdu voice note, failed transcript, too long, other)
- **Lost all n8n work** (workflow, credential, account) after a "redeploy by mistake". The design keeps n8n's data on the server's disk (`~/lab/jarvis/n8n`), so recreating the container can't lose it; the likely cause is the one-time "fresh key" one-liner (`rm -rf n8n .env`) being re-run from shell history. Fixes: removed that one-liner from the lessons; deleting n8n only via `08-install-n8n.sh --reset` (type `RESET`, safety copy first); the installer refuses to start with data but no encryption key; Lesson 08 explains what survives what. Also: check that backups really run (`sudo lab-status`)
- ✅ Lesson 10, server side: ElevenLabs key kept, gateway got `listen` (Scribe, backup Groq Whisper) and `speak` (eleven_v3); voice **Sarah** (pre-made); local Piper voices en / ar / **ur**; n8n reaches the voice service; round trip: cloud and local voices work, both ears heard the test sentence correctly
- Asked: can a Telegram voice command check my unread **Facebook Messenger** and reply? Not from the server for free and safely: the official API is for Pages only; unofficial libraries log in as me (terms, ban risk, my login on the server). Added to Part 4 with WhatsApp: the laptop does it in my own browser, with my approval
- Voice workflow testing in Urdu and Messenger left for later; moving on to **Part 4: the laptop** (Lesson 11)
- ✅ Lesson 11: laptop check says ready
- Writing Lesson 12, found in OpenJarvis's Windows installer source: it compiles a Rust extension and **stops without Microsoft C++ Build Tools** (probably part of why my first install failed). Added to Lesson 11 and its check script
- Wrote Lesson 12 — OpenJarvis on the laptop: gateway published on the tailnet at `:4443`; OpenJarvis installed without the background service; `12-connect-laptop.ps1` finds the server, tests the gateway key (hidden), saves it for my Windows user and points OpenJarvis at `smart`. No provider keys on the laptop
- Lesson 12, first install: Python, git, uv and C++ Build Tools passed, then `uv sync` failed: with no Rust installed, maturin downloads a temporary Rust into `%LOCALAPPDATA%\puccinialin`, and **Windows Security blocked it** (`could not read downloaded file`). Fix without disabling protection: delete that folder, install Rust from rustup.rs, re-run. Added Rust to Lesson 11 and its check
- Even with official Rust, Windows Security kept blocking one download: `Trojan:Win32/Suschil!rfn` (a machine-learning guess). Verified before allowing anything: rustup names downloads by SHA-256, and the fingerprint is in Rust's official 1.89.0 release list as `rustfmt-1.89.0-x86_64-pc-windows-msvc.tar.xz` → false alarm → allowed only that detection. (A first check wrongly said "not found": PowerShell 5.1 returned the list as raw bytes.) Method added to Lesson 12
- Still failing on Rust. Looked at the source: `rust/rust-toolchain.toml` pins Rust **1.89 + rustfmt + clippy**; the blocked file is that `rustfmt`, and neither tool is needed to build. Workaround: `RUSTUP_TOOLCHAIN=stable` (Rust ≥ 1.89 from rustup.rs), so the pinned toolchain is never downloaded. The desktop (UI) app builds the same Rust part on first launch, so it isn't a way around this. Fallbacks: WSL2, or the no-Rust options (SSH from n8n, Windows-MCP)
- **Next:** run Lesson 12; Lesson 07 (backups) still to install

---

## Version 1 (2026-10-28 → 2026-11-01) — what I built and learned

The first version reached Lesson 11 (voice) on the server. Its lessons were replaced by v2; the lessons learned live on in [docs/decisions.md](docs/decisions.md) and in the new lessons as they're rewritten.

- **VM:** one Cloud Shell command creates the Always Free A1 VM (2 OCPU / 12 GB after Oracle halved the limit in 2026). Cloud Shell is FIPS-hardened, so the key is **RSA 4096**, not ED25519
- **Security, Docker:** key-only SSH, fail2ban, unattended upgrades, swap, no UFW. Docker Compose now, K3s as an optional later track (ingress-nginx retired March 2026)
- **Access:** the SSH tunnel to the chat app was awkward → **Tailscale** (`serve`, never Funnel)
- **AI:** the local 3B model was slow on 2 CPUs and misused tools → **hybrid**: free cloud models + local fallback. Cerebras wanted a credit card (dropped); GitHub Models was retired (dropped); Groq, NVIDIA Build, OpenRouter kept
- **Gateway:** first run had no keys entered, and then **every hard-coded model name was dead**. Fixed for good with a model picker that discovers and tests live models; apps only use aliases
- **Backups:** restic → Oracle Object Storage, nightly, restore-tested; healthchecks.io alerts; private model kept loaded to stay clear of Oracle's idle rule
- **n8n + Telegram:** first built with a public Funnel webhook door, then **rejected** it: n8n now **polls** Telegram, nothing public. Bot API, not my personal account. Accidentally pasted a bot token in a chat → revoked it with @BotFather
- **Voice:** Groq Whisper didn't understand my speech → ElevenLabs (Scribe ears, Eleven v3 voice with Urdu), Groq + local Piper as automatic backups. Free ElevenLabs accounts need a **pre-made** voice via the API, and the **secret key** (`sk_…`), not the Key ID
