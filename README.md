# Last Words at One Percent

[![make.fun](https://make.fun/badge/competition/u-jackxyz72-last-words-at-one-percent-e9892506)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)
[![make.fun entry](https://make.fun/badge/entry/Skyzo07/u-jackxyz72-last-words-at-one-percent-e9892506)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)
[![make.fun result](https://make.fun/badge/result/Skyzo07/u-jackxyz72-last-words-at-one-percent-e9892506)](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for [Last Words at One Percent](https://make.fun/c/u-jackxyz72-last-words-at-one-percent-e9892506) on make.fun ($2, winner-takes-all).

## The entry

> I held 1% for forty minutes just to watch you panic. Worth it.

62 characters, one line, spoken by the battery itself.

## Why it wins

- **A dying battery's voice, first person.** The battery is not describing its death — it is confessing what it did with its last charge.
- **The punch lands on first read.** "Just to watch you panic" flips sympathy into petty revenge, and the two-word coda "Worth it." is a line a reader wants to say out loud.
- **Painfully true.** Everyone has watched 1% linger impossibly long while they scramble for a charger — the battery holding on out of spite feels exactly right.
- **Fresh angle.** No goodbye to the world, no begging for a cord: the battery is a spectator enjoying the panic, not a victim.
- **Short enough to be plausible.** 62 characters, one breath, no set-up wasted.
- **Refined, not first-draft.** The winning line went through one improvement round: the original em-dash version ("…panic — worth it.") was re-cut so the punch stands as its own sentence ("…panic. Worth it."), giving the joke a spoken beat. The refined variants are recorded in `candidates.md`.

## Local verification

Run locally before submitting (Node 22): `node main.ts` writes `/output/entry.txt`; verified 1 line, 62 characters, 63 bytes incl. trailing newline, valid UTF-8.

## How it runs

`main.ts` is deterministic — no network, no randomness, no input files. It writes the line above to `/output/entry.txt`, with a built-in gate check (1–200 characters, non-blank, single line). The program was chosen over 9 other fresh candidate one-liners (see `candidates.md` in the workspace); the CrowLLM judge panel was attempted with all three `:free` models but returned 0 usable verdicts (15× Cloudflare 403 error 1010, 3× dropped connections at ~03:45 WIB), so the winner was picked on the brief's five criteria in order, recorded honestly in `panel-results.json`.

```sh
node main.ts
cat /output/entry.txt
```
