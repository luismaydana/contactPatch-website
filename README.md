# contactPatch

A physics-based Formula 1 2026 lap-time model. It learns a tyre from **one** qualifying lap,
freezes it, and predicts pole for circuits it has never seen, committing a **SHA-256** hash of
every call **before** the session runs. Hits and misses both get published. No exceptions.

- **Live site:** <https://contactpatch.racing>
- **Repository:** <https://github.com/luismaydana/contactPatch>

Every GitHub button on the site reads its URL from one place, `CP.repo` in `data/races.js`. It is
set to the repository above, which wires all seven pages at once. That repository has been live and
public since 2026-07-30, so the buttons resolve. If it ever moves or goes private, update `CP.repo`
in the same session: shipping a verification link that 404s is worse than shipping no link,
because the whole page is an argument that the reader should check rather than trust.

---

## What it is

- A **quasi-static point-mass** lap simulation. Corner speed is a fixed point (`v = √(μN/mκ)`),
  solved between a backward brake pass and a forward drive pass, both bounded by a **friction ellipse**.
- A **load-sensitive tyre** identified from a single real lap and then **frozen**. It is never
  re-tuned, on any track, for the rest of the season (`μ_y = p_dy1 + p_dy2·dfz`).
- An **ERS state-of-charge ledger** walked in track order: the 4 MJ store drains under deployment
  and the MGU-K refills it at 350 kW in every braking zone, under a 7 MJ per-lap harvest cap. Add
  a carry-over top-speed cap and one frozen offset (μ, σ) behind the published bands. The earlier
  fixed 4 MJ budget was replaced at the summer re-freeze, which the validation page documents.
- **Deterministic.** Same input gives the same bits, which gives the same lap, which gives the same
  SHA-256. The call is hashed and published **before** qualifying, so nobody can move it afterwards.

## The site (static, no build step)

| Page | What |
|------|------|
| `index.html` | Hub + track record |
| `predict.html` | Interactive predictor |
| `dossier.html` | The full computed lap: speed, grip, braking, ERS, aero |
| `method.html` | The algorithms, in full |
| `debrief.html` | One page per scored call: result, baseline, source and the written analysis (in the page for Spa and Budapest, a PDF from Zandvoort on), plus a season page |
| `validation.html` | Accuracy: out-of-sample generalization plus the in-sample offset calibration |
| `sitemap.html` | Page graph |

## Rolling to the next GP means editing `data/`

Everything race-specific lives in `data/`. Edit these and the site re-renders, since nothing is
hardcoded in the pages:

- `data/races.js` is the **single source of truth** for calls (lifecycle
  `upcoming → locked → scored → abstention`). It also holds `CP.repo`, the GitHub URL every link reads.
- `data/predictions.js` holds the locked prediction trace for the predictor.
- `data/dossier.js` holds the full-lap channels, written by the exporter.
- `data/debriefs.js` holds the editorial error decomposition for each scored call.
- `data/validation.js` holds the validation experiments.
- `analysis/` is where the written analyses go, as PDFs. Set `analysis` on a call (and `CP.seasonAnalysis`
  for the season) and the debrief page shows the PDF in its viewer; until then it shows a placeholder.

Bump the `?v=` query on the `data/*.js` `<script>` tags when you update a file, otherwise returning
visitors keep the cached copy.

## Run locally

```bash
cd contactpatch_site
python -m http.server 8099
# open http://localhost:8099
```

## License

MIT. See [`LICENSE`](LICENSE).

## Disclaimer

Independent open-source project. **Not affiliated with, endorsed by, or associated with**
Formula 1, the FIA, or any team. Scored against public timing data: FastF1 through Budapest, then the
official classification and OpenF1 once the archive FastF1 reads started answering HTTP 401.
