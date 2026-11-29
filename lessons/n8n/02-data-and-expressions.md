# n8n 02 — Data and expressions

**Goal:** calculate and write with your data. By the end, each job from n8n 01 gets a **monthly amount in SAR**, an **apply / skip** decision against your target, a ready **email subject** and today's date, all from **expressions** (`{{ }}`).

**Time:** 30 minutes. **Cost:** $0. **Before you start:** [n8n 01](01-first-workflow.md) done: the workflow `n8n 01 — first workflow` with the 3 pinned jobs.

---

## Part A — What an expression is

Every field in a node has two modes:

| Mode | You type | n8n uses |
|---|---|---|
| **Fixed** | `new` | exactly `new`, for every item |
| **Expression** | `{{ $json.company }}` | the value **of each item**: `Nordlicht Cloud GmbH`, then `Harbor Data Ltd`, then `QuickHost LLC` |

- Whatever is inside `{{ }}` is a small piece of **JavaScript**. n8n works it out **once per item**.
- `$json` means *"the current item's data, coming from the node just before"*. So `$json.company` is that item's `company` field.
- Hover over any field to see the **Fixed | Expression** switch. Typing `{{` switches to Expression by itself.

## Part B — Copy the workflow from n8n 01

Keep n8n 01 as it is, and work on a copy.

1. Open `n8n 01 — first workflow` → **⋯** (top right) → **Duplicate** → name `n8n 02 — expressions` → **Duplicate**.
2. In the copy, click **Execute workflow**. ✅ **Check:** *Job details* shows **3 items** (rates 85, 70, 25, each with `status = new`).

## Part C — Your first calculation: hourly rate → SAR per month

Your target is **30,000 SAR a month**. Job posts give dollars per hour. A full month is about **160 hours**, and **1 USD = 3.75 SAR** (the riyal is pegged to the dollar, so this number doesn't change).

1. Click **+** after *Job details* → **Edit Fields (Set)**. Rename it `Monthly amount` (F2).
2. Turn on **Include Other Input Fields** (All), so the job data is kept.
3. **Add Field**: name `monthly_sar`, type **Number**.
4. **Drag and drop:** on the left, the INPUT panel shows the fields from *Job details*. Drag **rate_usd_hour** into the value box. n8n writes `{{ $json.rate_usd_hour }}` for you, and the **Result** under the box shows `85`.
5. Click inside the braces and change it to:

   ```
   {{ $json.rate_usd_hour * 160 * 3.75 }}
   ```

6. **Execute step.** ✅ **Check** (Table view):

| title | rate_usd_hour | monthly_sar |
|---|---|---|
| Senior OpenShift Engineer (Contract, 6 months) | 85 | 51000 |
| Kubernetes Platform Lead (B2B) | 70 | 42000 |
| Junior Linux Admin | 25 | 15000 |

**Round it.** Rates like `82.5` give decimals. Change the value to

```
{{ ($json.rate_usd_hour * 160 * 3.75).round() }}
```

Same results here, but now always a whole number. `.round()` is one of n8n's helpers; `.round(2)` keeps 2 decimals.

> **Why the brackets?** `( … ).round()` rounds the *result*. Without them, `.round()` would only round `3.75`.

## Part D — Decisions and text with expressions

Fields in **one** Edit Fields node can't see each other, so `monthly_sar` isn't usable inside *Monthly amount* yet. Use the **next** node.

1. **+** after *Monthly amount* → **Edit Fields (Set)** → rename `Prepare reply`. Turn on **Include Other Input Fields** (All).
2. **Add Field**: `decision`, type **String**, value:

   ```
   {{ $json.monthly_sar >= 30000 ? 'apply' : 'skip' }}
   ```

   This reads: *if the month pays 30,000 SAR or more, write `apply`, otherwise `skip`*. (n8n 04 teaches the If node for bigger decisions.)
3. **Add Field**: `summary`, type **String**, text and expressions mixed:

   ```
   {{ $json.title }} at {{ $json.company }}: {{ $json.monthly_sar.format() }} SAR/month
   ```

   `.format()` adds thousands separators: `51000` → `51,000`.
4. **Add Field**: `email_subject`, type **String**:

   ```
   Senior Cloud & Linux Architect — Immediate Availability for {{ $json.title }}
   ```

5. **Execute step.** ✅ **Check:**

| decision | summary |
|---|---|
| apply | Senior OpenShift Engineer (Contract, 6 months) at Nordlicht Cloud GmbH: 51,000 SAR/month |
| apply | Kubernetes Platform Lead (B2B) at Harbor Data Ltd: 42,000 SAR/month |
| skip | Junior Linux Admin at QuickHost LLC: 15,000 SAR/month |

## Part E — Dates: `$now` and `$today`

`$now` is the current date and time; `$today` is today at 00:00. Both use your server's time zone (**Asia/Riyadh**, set in Lesson 06).

In *Prepare reply*, add three **String** fields:

| Field | Value | Result (example: 29 Nov 2026, 12:30) |
|---|---|---|
| `found_on` | `{{ $now.toFormat('dd LLL yyyy, HH:mm') }}` | `29 Nov 2026, 12:30` |
| `follow_up_on` | `{{ $today.plus({ days: 3 }).toFormat('cccc d LLLL') }}` | `Wednesday 2 December` |
| `file_name` | `proposal-{{ $json.company.toLowerCase().replaceAll(' ', '-') }}-{{ $now.toFormat('yyyy-MM-dd') }}.txt` | `proposal-nordlicht-cloud-gmbh-2026-11-29.txt` |

Execute step. Every job gets the same date, because all 3 items run at the same moment.

Format letters you'll use most:

| Letters | Gives | Letters | Gives |
|---|---|---|---|
| `dd` | 29 | `HH:mm` | 12:30 (24-hour) |
| `LLL` / `LLLL` | Nov / November | `h:mm a` | 12:30 PM |
| `yyyy` | 2026 | `cccc` | Sunday |

## Part F — Data from an earlier node: `$('Node name')`

`$json` only sees the node **right before**. To read any earlier node, use its name:

1. In *Prepare reply*, add a **String** field `first_status`, value:

   ```
   {{ $('Job details').item.json.status }}
   ```

   Easiest way: in the INPUT panel, choose **Job details** from the node list at the top, then drag **status** in. n8n writes this for you.
2. Execute step → every item shows `new`.

`.item` means *"the item that belongs to this one"*: for the QuickHost job it reads the QuickHost row in *Job details*. n8n keeps track of that link for you.

## Part G — Save, run all, look back

1. **Execute workflow** → all 4 nodes green, **3 items** on every line.
2. Make sure the top bar shows **Saved** (else **Ctrl+S**).
3. **Executions** → open the run → open *Prepare reply* → the summaries are there.

## Part H — Try it yourself (10 minutes)

1. Part-time: change `160` to `120` hours in *Monthly amount*. Run. Harbor Data becomes **31,500** (still `apply`); Nordlicht **38,250**.
2. Add a field `weekly_usd`: `{{ $json.rate_usd_hour * 40 }}` → Nordlicht **3400**.
3. Add a field `company_upper`: `{{ $json.company.toUpperCase() }}` → `HARBOR DATA LTD`.
4. Break it on purpose: write `{{ $json.rate }}` (a field that doesn't exist). The Result shows **[undefined]** or stays empty. That's what a typo in a field name looks like.

Set the hours back to `160` when you're done.

## Checklist

- [ ] `n8n 02 — expressions` has 4 nodes and runs with 3 items everywhere
- [ ] *Monthly amount* gives 51000 / 42000 / 15000
- [ ] *Prepare reply* gives apply / apply / skip and the summaries with commas (51,000)
- [ ] Dates show today in Riyadh time
- [ ] I can read a field from an earlier node with `$('Node name').item.json.field`

## Check your understanding

1. What's the difference between `new` (Fixed) and `{{ $json.status }}` (Expression)?
2. Why can't `decision` use `monthly_sar` inside the same *Monthly amount* node?
3. What does `( … ).round()` do, and why the brackets?
4. `$json` vs `$('Job details').item.json`: which node does each read?
5. Write an expression for "tomorrow" as `30 Nov`.

<details><summary>Answers</summary>

1. Fixed is the same text for every item; the expression takes each item's own `status`.
2. All fields of one node are worked out from the node's **input**; `monthly_sar` only exists in its **output**.
3. Rounds the whole result to a whole number; without brackets only the last number would be rounded.
4. `$json`: the node just before. `$('Job details')…`: that named node, for the matching item.
5. `{{ $today.plus({ days: 1 }).toFormat('d LLL') }}`

</details>

## If something goes wrong

| Problem | Fix |
|---|---|
| The value shows `{{ $json.company }}` as plain text | The field is in **Fixed** mode: hover → choose **Expression** |
| Result: **[undefined]** or empty | Field name typo (names are case-sensitive: `rate_usd_hour` ≠ `Rate_usd_hour`), or the field is in another node: use `$('Node name')…` |
| `monthly_sar.format is not a function` | `monthly_sar` is text, not a number: set its type to **Number** in *Monthly amount* |
| *Referenced node is unexecuted* | Run the whole workflow (**Execute workflow**), not just one step |
| Dates are 3 hours off | The time zone isn't Asia/Riyadh: Lesson 06 *If something goes wrong* → `TZ_NAME` |
| *Include Other Input Fields* is missing | Older n8n: **Options** → **Include Other Input Fields** |

## Next

**n8n 03 — Triggers:** workflows that start by themselves: every morning on a schedule (your daily job search), from a web address (webhook) and from a simple web form, and what **Publish** really does.
