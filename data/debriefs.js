/* contactPatch: the debriefs (per-call error decomposition). ONE entry per SCORED call.
   Editorial + numeric. The authoritative facts (predicted pole, real time, error,
   verdict, driver, sha) live in data/races.js. This file holds the STORY: how the
   delta decomposes, the diagnosis, and the lessons.

   Adding a debrief when a race is scored:
     1) in races.js, flip that call state -> "scored" and fill real/err/verdict/driver
     2) add an object here, keyed by the same `key` the call uses (e.g. "Budapest")
   debrief.html then features it automatically (latest scored wins) and keeps the
   older debriefs selectable. Nothing race-specific is hardcoded in the page.

   Blocks are OPTIONAL. Omit `waterfall`, `upside` or `lockNote` and the page just
   skips them, so a HIT or a VOID still renders cleanly without a miss-decomposition. */
window.DEBRIEFS = {

  Spa: {
    round: 10,
    kicker: "When it misses",
    title: "It wasn't the physics.",
    lead: "Spa landed just outside the 2σ band. But feed the model the line Antonelli actually drove and the same frozen physics reproduces his lap to −0.36%. So the tyre and the aero were not the problem. The line the model draws for itself was.",

    // delta decomposition: how the model's lap grows into the real one, term by term
    waterfall: {
      cap: "The line cost 2.36 s",
      bars: [
        { val:"101.6",  h:40,  cls:"steel", cap:"generated<br>line" },
        { val:"+2.36",  h:92,  cls:"race",  cap:"+ the<br>LINE" },
        { val:"+0.04",  h:20,  cls:"steel", cap:"+ cap" },
        { val:"+0.37",  h:26,  cls:"steel", cap:"+ physics<br>residual" },
        { val:"104.36", h:100, cls:"ink",   cap:"real<br>(ANT pole)" }
      ]
    },

    stats: [
      { v:"−0.36%", l:"physics on the real line", hot:1 },
      { v:"36.6%",       l:"less curvature than driven" },
      { v:"+29 m",       l:"generated line is longer" },
      { v:"≤3.7%",  l:"of the miss traceable to elevation, at most" }
    ],

    diagnosis: "The line handed to the solver is a <b>minimum-curvature</b> path, smoother than anything a driver would actually take. That is the bug in one sentence: the optimiser is minimising curvature when pole is won on minimum time. Everything downstream inherits it.",
    diagnosisHref: "method.html#line",
    diagnosisText: "Why the line failed →",

    // a real positive inside the miss
    upside: { v:"+1.2%", l:"top speed, the one number that landed inside the band" },

    // lock hygiene, declared rather than buried (Spa-specific: pre-dates the tightened lock)
    lockNote: "Worth flagging: the Spa call was committed <b>before</b> the lock process was tightened. Its hash 03ea1c08 was assembled with about <b>1 ms of internal drift</b>, because two separate runs got mixed together when the string was built (bands from one, point estimate from the other). Re-running the frozen model today lands 1 ms away and so does <b>not</b> reproduce that hash. It changes nothing about the result. The miss is 2.36 s, roughly three orders of magnitude larger than the drift, and the model itself is deterministic: same code and same input give the same bits. From Budapest onward every call is locked from a <b>single verified run</b>, with CLI and service agreeing on one hash, and reproduces bit for bit. Budapest is b22f8479. This is here because leaving it out would have been the dishonest option."
  },

  Budapest: {
    round: 11,
    kicker: "The hypothesis test",
    title: "Wrong again. This one names the cause.",
    lead: "Budapest went up as an experiment. After Spa the open question was whether the 2026 bias belonged to long fast corners or whether it ran through everything. Budapest has no sustained fast corners, and the line the model generates there sits almost on the centreline, so the Spa failure mode could not apply. It missed by 4.19σ anyway. That leaves the cornering envelope itself, and nothing else.",

    // delta decomposition: how the called lap grows into the real one, term by term
    waterfall: {
      cap: "The envelope cost 3.59 s",
      bars: [
        { val:"73.61",  h:40,  cls:"steel", cap:"called<br>(1:13.613)" },
        { val:"~0.0",   h:18,  cls:"steel", cap:"+ cap<br>(rule was right)" },
        { val:"~0.0",   h:18,  cls:"steel", cap:"+ line<br>(ruled out)" },
        { val:"+3.6",   h:96,  cls:"race",  cap:"+ the 2026<br>ENVELOPE" },
        { val:"77.21",  h:100, cls:"ink",   cap:"real<br>(NOR pole)" }
      ]
    },

    stats: [
      { v:"+8.2 s", l:"more real time at 120–160 km/h than modeled", hot:1 },
      { v:"+5.7 s", l:"more model time at 200–250 km/h, where it rides through instead" },
      { v:"−0.08 s", l:"S1 delta vs 2025: the straights are flat, S2 and S3 carry all of it" },
      { v:"0.27 m", l:"line offset from the centreline, which rules out Spa's failure mode" }
    ],

    diagnosis: "The frozen grip-and-downforce product lets the model carry <b>200–250 km/h</b> through corners the real 2026 car takes at <b>120–160</b>. It is the same term Spa exposed once the line was taken out of the picture: <b>+0.37 s</b> there against <b>+3.59 s</b> here. Global, then, but not uniform, with its size tracking how much of a given lap is spent in medium-speed corners. It stayed hidden through calibration for the ordinary reason that in-sample fits hide things. μ soaked up the average optimism across those four circuits, and with n = 4 that average did not carry to a fifth. The response was written down before the session ran: a documented re-freeze over the summer break with both misses folded in as data, rather than a quiet retune mid-season.",
    diagnosisHref: "method.html#solver",
    diagnosisText: "How the envelope is built →",

    // real positives inside the miss
    upside: { v:"+2.32 s", l:"slower than the 2025 pole, right inside the +1.6% to +4.6% range the other nine repeated circuits measured this season. The season pattern held; the miss is the model's." },

    lockNote: "The lock process adopted after Spa held up end to end. Budapest was committed from a <b>single verified run</b>, re-running the frozen model reproduces <b>1:13.613</b> exactly, and the released preimage hashes to b22f8479 bit for bit. The physics missed. The bookkeeping didn't. Two calls, two misses, one failure mode isolated, which is roughly what the registry was built to do."
  }

};
