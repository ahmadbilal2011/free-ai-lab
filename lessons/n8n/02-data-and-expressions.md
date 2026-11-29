# n8n 02 — Data and expressions

**Goal:** calculate and write with your data. By the end, each customer from n8n 01 gets a PKR amount, a ready-to-send message and today's date, all from **expressions** (`{{ }}`).

**Time:** 30 minutes. **Cost:** $0. **Before you start:** [n8n 01](01-first-workflow.md) done: the workflow `n8n 01 — first workflow` with 3 pinned customers.

---

## Part A — What an expression is

Every field in a node has two modes:

| Mode | You type | n8n uses |
|---|---|---|
| **Fixed** | `Riyadh` | exactly `Riyadh`, for every item |
| **Expression** | `{{ $json.customer }}` | the value **of each item**: `Ahmad`, then `Usman`, then `Sara` |

- Whatever is inside `{{ }}` is a small piece of **JavaScript**. n8n works it out **once per item**.
- `$json` means *"the current item's data, coming from the node just before"*. So `$json.customer` is that item's `customer` field.
- Hover over any field to see the **Fixed | Expression** switch. Typing `{{` switches to Expression by itself.

## Part B — Copy the workflow from n8n 01

Keep n8n 01 as it is, and work on a copy.

1. Open `n8n 01 — first workflow` → **⋯** (top right) → **Duplicate** → name `n8n 02 — expressions` → **Duplicate**.
2. In the copy, click **Execute workflow**. ✅ **Check:** *Customer details* shows **3 items** (Ahmad 500, Usman 1200, Sara 75, each with `city`).

## Part C — Your first calculation: SAR → PKR

1. Click **+** after *Customer details* → **Edit Fields (Set)**. Rename it `Convert to PKR` (F2).
2. Turn on **Include Other Input Fields** (All), so the customer data is kept.
3. **Add Field**: name `pkr_amount`, type **Number**.
4. **Drag and drop:** on the left, the INPUT panel shows the fields from *Customer details*. Drag **sar_amount** into the value box. n8n writes `{{ $json.sar_amount }}` for you, and the **Result** under the box shows `500`.
5. Click inside the braces and change it to:

   ```
   {{ $json.sar_amount * 74.5 }}
   ```

   `74.5` is an example rate. In n8n 06 the live rate comes from the internet.
6. **Execute step.** ✅ **Check** (Table view):

| customer | sar_amount | pkr_amount |
|---|---|---|
| Ahmad | 500 | 37250 |
| Usman | 1200 | 89400 |
| Sara | 75 | 5587.5 |

**Round it.** Money in whole rupees: change the value to

```
{{ ($json.sar_amount * 74.5).round() }}
```

Execute again: Sara is now **5588**. `.round()` is one of n8n's helpers; `.round(2)` keeps 2 decimals.

> **Why the brackets?** `( … ).round()` rounds the *result*. Without them, `.round()` would only round `74.5`.

## Part D — Writing text with expressions

Fields in **one** Edit Fields node can't see each other, so `pkr_amount` isn't usable inside *Convert to PKR* yet. Use the **next** node.

1. **+** after *Convert to PKR* → **Edit Fields (Set)** → rename `Write message`. Turn on **Include Other Input Fields** (All).
2. **Add Field**: `message`, type **String**, value (text and expressions mixed):

   ```
   Dear {{ $json.customer }}, {{ $json.sar_amount }} SAR = {{ $json.pkr_amount.format() }} PKR
   ```

   `.format()` adds thousands separators: `37250` → `37,250`.
3. **Add Field**: `size`, type **String**, value:

   ```
   {{ $json.sar_amount >= 1000 ? 'big' : 'normal' }}
   ```

   This reads: *if the amount is 1000 or more, write `big`, otherwise `normal`*. (n8n 04 teaches the If node for bigger decisions.)
4. **Execute step.** ✅ **Check:**

| customer | message | size |
|---|---|---|
| Ahmad | Dear Ahmad, 500 SAR = 37,250 PKR | normal |
| Usman | Dear Usman, 1200 SAR = 89,400 PKR | big |
| Sara | Dear Sara, 75 SAR = 5,588 PKR | normal |

## Part E — Dates: `$now` and `$today`

`$now` is the current date and time; `$today` is today at 00:00. Both use your server's time zone (**Asia/Riyadh**, set in Lesson 06).

In *Write message*, add three **String** fields:

| Field | Value | Result (example: 29 Nov 2026, 12:30) |
|---|---|---|
| `created` | `{{ $now.toFormat('dd LLL yyyy, HH:mm') }}` | `29 Nov 2026, 12:30` |
| `valid_until` | `{{ $today.plus({ days: 3 }).toFormat('cccc d LLLL') }}` | `Wednesday 2 December` |
| `file_name` | `receipt-{{ $json.customer }}-{{ $now.toFormat('yyyy-MM-dd') }}.pdf` | `receipt-Ahmad-2026-11-29.pdf` |

Execute step. Every customer gets the same date, because all 3 items run at the same moment.

Format letters you'll use most:

| Letters | Gives | Letters | Gives |
|---|---|---|---|
| `dd` | 29 | `HH:mm` | 12:30 (24-hour) |
| `LLL` / `LLLL` | Nov / November | `h:mm a` | 12:30 PM |
| `yyyy` | 2026 | `cccc` | Sunday |

## Part F — Data from an earlier node: `$('Node name')`

`$json` only sees the node **right before**. To read any earlier node, use its name:

1. In *Write message*, add a **String** field `from_city`, value:

   ```
   {{ $('Customer details').item.json.city }}
   ```

   Easiest way: in the INPUT panel, choose **Customer details** from the node list at the top, then drag **city** in. n8n writes this for you.
2. Execute step → every item shows `Riyadh`.

`.item` means *"the item that belongs to this one"*: for Sara's item it reads Sara's row in *Customer details*. n8n keeps track of that link for you.

## Part G — Save, run all, look back

1. **Execute workflow** → all 4 nodes green, **3 items** on every line.
2. Make sure the top bar shows **Saved** (else **Ctrl+S**).
3. **Executions** → open the run → open *Write message* → the messages are there.

## Part H — Try it yourself (10 minutes)

1. Change the rate from `74.5` to `75` in *Convert to PKR*. Run. Usman becomes **90,000 PKR**.
2. Add a field `customer_upper`: `{{ $json.customer.toUpperCase() }}` → `AHMAD`.
3. Add a field `fee`: 2% of the PKR amount, rounded: `{{ ($json.pkr_amount * 0.02).round() }}` → Ahmad **745**.
4. Break it on purpose: write `{{ $json.amount }}` (a field that doesn't exist). The Result shows **[undefined]** or stays empty. That's what a typo in a field name looks like.

## Checklist

- [ ] `n8n 02 — expressions` has 4 nodes and runs with 3 items everywhere
- [ ] *Convert to PKR* gives 37250 / 89400 / 5588
- [ ] *Write message* gives the three messages with commas (37,250)
- [ ] Dates show today in Riyadh time
- [ ] I can read a field from an earlier node with `$('Node name').item.json.field`

## Check your understanding

1. What's the difference between `Riyadh` (Fixed) and `{{ $json.city }}` (Expression)?
2. Why can't `message` use `pkr_amount` inside the same *Convert to PKR* node?
3. What does `( … ).round()` do, and why the brackets?
4. `$json` vs `$('Customer details').item.json`: which node does each read?
5. Write an expression for "tomorrow" as `30 Nov`.

<details><summary>Answers</summary>

1. Fixed is the same text for every item; the expression takes each item's own `city`.
2. All fields of one node are worked out from the node's **input**; `pkr_amount` only exists in its **output**.
3. Rounds the whole result to a whole number; without brackets only the last number would be rounded.
4. `$json`: the node just before. `$('Customer details')…`: that named node, for the matching item.
5. `{{ $today.plus({ days: 1 }).toFormat('d LLL') }}`

</details>

## If something goes wrong

| Problem | Fix |
|---|---|
| The value shows `{{ $json.customer }}` as plain text | The field is in **Fixed** mode: hover → choose **Expression** |
| Result: **[undefined]** or empty | Field name typo (names are case-sensitive: `sar_amount` ≠ `SAR_amount`), or the field is in another node: use `$('Node name')…` |
| `pkr_amount.format is not a function` | `pkr_amount` is text, not a number: set its type to **Number** in *Convert to PKR* |
| *Referenced node is unexecuted* | Run the whole workflow (**Execute workflow**), not just one step |
| Dates are 3 hours off | The time zone isn't Asia/Riyadh: Lesson 06 *If something goes wrong* → `TZ_NAME` |
| *Include Other Input Fields* is missing | Older n8n: **Options** → **Include Other Input Fields** |

## Next

**n8n 03 — Triggers:** workflows that start by themselves: on a schedule, from a web address (webhook) and from a simple web form, and what **Publish** really does.
