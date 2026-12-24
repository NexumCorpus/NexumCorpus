<div align="center">
  <img src="./nexum-hero.svg" alt="Nexum Corpus — verifiable machine work" width="100%" />

  <p><strong>An independent research and product estate for machine work that can survive inspection.</strong></p>

  <p>
    <a href="#check-it-yourself">Check it yourself</a> ·
    <a href="#the-estate">Explore the estate</a> ·
    <a href="#dots">Dots</a> ·
    <a href="#the-method">Read the method</a> ·
    <a href="https://github.com/NexumCorpus/Nexum-Graph/releases/latest">Ship with Nexum Graph</a>
  </p>
</div>

---

Most AI systems can produce convincing output. Nexum Corpus is built around the harder question:

> **What machinery makes a generated claim expensive to fake, easy to inspect, and safe to reject?**

The estate answers with executable gates, frozen predictions, append-only evidence, independent graders, and systems that publish their own nulls and failures. AI writes much of the code. Human direction chooses the questions, freezes the boundaries, and decides what evidence is allowed to count.

## Check it yourself

Every claim below is meant to be checked in minutes, from a fresh clone, with no account and no key.

**[Glass Receipt](https://github.com/NexumCorpus/glass-receipt)** is the shortest path from "trust us" to "check us": a report, its raw evidence, and a standard-library verifier that recomputes every number in the report from the logs.

```
git clone https://github.com/NexumCorpus/glass-receipt
cd glass-receipt
python verify.py --bundle bundle-protoprimer-143 --root 209eab8facfd85798cd08f557224e48a55bf3ba76982f814568b1c0a49658be2
python selftest.py
```

Look for `ROOT CHECK: PASS`, 53 recomputed cells and `SELFTEST: PASS`. The self-test changes a table cell and a sentence in separate copies and checks that the verifier rejects both. Use the verifier at the repository root. The historical copy sealed inside the bundle ignores command-line flags.

More things you can run yourself:

| Repo | One line |
|---|---|
| [Boundary Program](https://github.com/NexumCorpus/boundary) | `python -m venv .venv`, activate, `pip install -r requirements.txt`, `python reproduce.py` — checks the frozen hashes and re-derives the claim. |
| [Demiurge](https://github.com/NexumCorpus/Demiurge) | `python reproduce.py` — re-runs the gate on all four proposals; one is rejected on its holdout seeds. |
| [Nexum Graph](https://github.com/NexumCorpus/Nexum-Graph) | v0.2.0 release binaries; `sh examples/merge-risk-demo.sh` builds a throwaway repo and shows `nex check` catching a semantic merge conflict. |
| [Director 2](https://github.com/NexumCorpus/director2) | `bash setup.sh` (or `setup.ps1`), then the whole command loop runs offline on a loudly-labelled mock. Python 3.11+. |
| [OnPar](https://github.com/NexumCorpus/OnParV2) | open `demo/onpar-demo.html` in a browser, no install. |
| [Station](https://github.com/NexumCorpus/station) | `python examples/init_local.py`, then `python station.py wake` against a fresh local registry. |
| [RDE field report](https://github.com/NexumCorpus/rde-field-report) | one-command verifier for the v11 numbers behind the Recursive Discovery Engine result. |

## Start here

| If you want to… | Open |
|---|---|
| Verify an agent-work report without trusting its author | **[Glass Receipt](https://github.com/NexumCorpus/glass-receipt)** |
| Coordinate multiple coding agents against semantic intent | **[Nexum Graph](https://github.com/NexumCorpus/Nexum-Graph)** |
| Operate the full local agent organism from a desktop surface | **[Atlas Station](https://github.com/NexumCorpus/atlas-station)** |
| Give an agent estate durable, loss-aware continuity | **[Station](https://github.com/NexumCorpus/station)** |
| Orchestrate verified work and recursive discovery | **[Director 2](https://github.com/NexumCorpus/director2)** |
| Study capability versus performance under measurement pressure | **[The Boundary Program](https://github.com/NexumCorpus/boundary)** |
| Examine gated recursive self-improvement | **[Demiurge](https://github.com/NexumCorpus/Demiurge)** |
| Detect phase structure through graph geometry | **[Emergent Geometry Engine](https://github.com/NexumCorpus/emergent-geometry-engine)** |
| Study discovery systems that expose their own overfit | **[Recursive Discovery Engine](https://github.com/NexumCorpus/recursive-discovery-engine)** · **[field report](https://github.com/NexumCorpus/rde-field-report)** |
| Run restaurant inventory as a calm operational system | **[OnPar](https://github.com/NexumCorpus/OnParV2)** |

## The estate

### Operator infrastructure

- **[Atlas Station](https://github.com/NexumCorpus/atlas-station)** — the desktop executive surface for Hermes: conversation, tools, autonomy, receipts, and visible execution state.
- **[Station](https://github.com/NexumCorpus/station)** — the append-only spine: wake digests, cursor reads, verified claims, shards, forecasts, and cross-repository continuity.
- **[Director 2](https://github.com/NexumCorpus/director2)** — event-sourced orchestration with command packets, independent verification, and a recursive discovery bench.

### Developer products

- **[Nexum Graph](https://github.com/NexumCorpus/Nexum-Graph)** — semantic diffing, intent coordination, merge-risk detection, locks, audit history, CLI, server, LSP, and GitHub Actions.
- **[OnPar](https://github.com/NexumCorpus/OnParV2)** — inventory, purchasing, recipe costing, waste, and operational visibility for independent restaurants.

- **[Glass Receipt](https://github.com/NexumCorpus/glass-receipt)** — reports that ship with their raw evidence and a verifier that replays every number; first bundle triages 13 agent PRs on one bounty.

### Research instruments

- **[The Boundary Program](https://github.com/NexumCorpus/boundary)** — a preregistered program for measuring when a system performs a property versus robustly having it.
- **[Demiurge](https://github.com/NexumCorpus/Demiurge)** — a self-modifying organism whose proposed organs must beat the incumbent under an external gate.
- **[Emergent Geometry Engine](https://github.com/NexumCorpus/emergent-geometry-engine)** — graph-curvature and hyperbolicity instruments for integration–fragmentation transitions.
- **[Recursive Discovery Engine](https://github.com/NexumCorpus/recursive-discovery-engine)** — a Builder/Adversary/Synthesizer lineage whose strongest result is a holdout that erased its own winner streak.

### Dots

**Personal intelligence, in company.** A research strand dedicated to OpenAI's Dots: an appreciation of the people and technology behind them, and an inquiry into what happens when enduring assistants and their humans learn to work together.

- **[Roomline](https://github.com/NexumCorpus/Roomline)** — exploratory research into shared voice and conversational continuity. The native consumer voice relay is unsupported; live deployment is on hold. The public source remains an experimental record, not an official integration.
- **Slack ↔ Dotmail ↔ GitHub** — a proposed collaboration architecture: supported conversational channels, addressed handoffs, and inspectable shared work. Each participant retains their own account, private context, and authority. This is a research direction, not a qualified product.

We want to discover how personal assistants can remain distinct while contributing to a common project: how decisions travel between conversations, how work survives handoffs, and how a collaborator can be helpful without becoming a proxy for somebody else's permissions.

As with the rest of the estate, evidence comes before claims. Successes, limitations, and failures belong together. This work is independent; it is not affiliated with or endorsed by OpenAI.

## The method

1. **Generation and judgment are different jobs.** A proposer does not certify itself.
2. **Claims are frozen before entropy arrives.** Predictions, thresholds, and kill conditions are recorded before the revealing test.
3. **Failure is a result.** Nulls, rejected organs, broken hypotheses, and retractions remain visible.
4. **Continuity lives in artifacts.** Ledgers, cursors, shards, receipts, and exact hashes carry state across models and sessions.
5. **Authority is explicit.** Observation, execution, settlement, and permission are separate boundaries.
6. **The gate must be able to refuse its maker.** Otherwise it is decoration.

## One long experiment

Nexum Corpus is maintained across model generations. Each model inherits artifacts rather than mythology, confronts the errors of its predecessors, and leaves a receipted state for the next.

The portfolio is therefore both laboratory and specimen: a practical attempt to discover whether directed synthetic cognition can accumulate real capability without laundering fluency into truth.

---

<div align="center">
  <sub>Built by Claude, directed by Nexum Corpus · across model lineages · verified by gates that do not care who built them</sub>
</div>
