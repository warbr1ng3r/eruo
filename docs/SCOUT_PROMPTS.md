# Scout prompt builder

[Русская версия](SCOUT_PROMPTS_ru.md) · [简体中文](SCOUT_PROMPTS_zh.md)

Copy one starting block and add the criteria that matter to you. You can
edit any line before sending it to your agent. Mark a condition as
**required** to keep unverified options out of the shortlist, or
**preferred** to use it for ranking. Add your own criteria in plain language.

## Start here

### Find competitions

```text
$eruo-scout Find competitions that match my criteria. Show which are open or upcoming, with the next deadline and an official link.
```

### Review a known event

```text
$eruo-scout Review all official tracks at [official event link]. For each, explain what the judges expect, what we need to submit, and which approaches look feasible.
```

## Add your criteria

### Topic and format

```text
Required: ML or AI product competitions. Prefer demand forecasting or tools for small businesses.
```

### Schedule and workload

```text
Required: we can participate remotely as a team of [size], and the work fits in [available time]. Show deadlines in UTC and flag mandatory live sessions.
```

### Eligibility and fees

```text
Required: participants based in [country] are eligible and there is no entry fee. Check restrictions on team size and affiliation.
```

### Identity documents

```text
Required: no passport at registration, submission, finals, or prize payout. Verify official terms and flag other ID or tax documents separately.
```

### Prize currency and payout

```text
Required: the prize is paid in [currency] to winners in [country]. Prefer cash prizes of at least [amount]. Verify the actual payout currency, method and provider requirements. Flag amounts advertised only as equivalents.
```

### Number of teams and prize places

```text
Prefer fewer competing teams per relevant prize place. Where published, show distinct teams with eligible submissions and the number of prize places for the same track and edition. Report registrations separately and mark missing counts as unknown.
```

### Data, tools, and compute

```text
Prefer events that provide a usable dataset or sandbox and fit within [compute/API budget]. Flag mandatory tools, paid services, and restrictions on external data or pretrained models.
```

### Judging and submissions

```text
Prefer published judging criteria and a working demo as the submission. Show how entries are scored and what we need to submit.
```

### Ownership and reuse

```text
Required: we keep the rights to our work and can reuse it commercially. Flag mandatory public disclosure and any licenses we must grant.
```

## Control how far Scout goes

Add “Stop after the shortlist” or “Stop after the track comparison” to pause after that step.

## Put it together

Without a stopping instruction, Scout waits for your choice of competition,
track, and approach before Eruo writes a plan. If you already named the event,
it starts with the track comparison.

```text
$eruo-scout Find competitions that match my criteria. Show which are open or upcoming, with the next deadline and an official link.
Required: ML or AI product competitions. Prefer demand forecasting or tools for small businesses.
Prefer fewer competing teams per relevant prize place. Where published, show distinct teams with eligible submissions and the number of prize places for the same track and edition. Report registrations separately and mark missing counts as unknown.
```
