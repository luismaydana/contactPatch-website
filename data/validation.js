/* contactPatch: validation data. The numbers behind "how accurate is it, really".
   TWO separate experiments, kept explicitly apart (this is the whole point):

   A) Generalization: the tyre is fit to ONE real lap (Suzuka 2026), frozen, then the
      full-lap sim is scored on the REAL driven lines of circuits it never saw. This tests
      whether the tyre transfers. Regime: real GPS lines.

   B) Offset calibration: an in-sample fit on GENERATED minimum-curvature lines (the SAME
      regime the live predictor runs in, since before a session there is no real line). These
      four circuits ARE the calibration set: their mean error is the frozen offset μ, their
      sample scatter is σ. Regime: generated.

   Shanghai appears in BOTH with opposite sign (+7.38% real / −1.97% generated). That is the
   model's dominant sensitivity (racing line) made visible, the same one behind the Spa miss,
   and not a contradiction. The offset μ was calibrated in regime B, where Shanghai is
   in-range, so the offset never saw the +7.38%.

   Edit this file to add rows as more circuits are backtested. validation.html re-renders.
   Live scored calls are read from races.js and are NOT duplicated here. */
window.VALIDATION = {

  // ---- A) out-of-sample generalization, REAL driven lines ----
  generalization: {
    fitLap: "Suzuka 2026",
    fitResidualPct: 1.26,          // residual on the fit lap itself
    regime: "real driven lines",
    band: 1.4,                     // the ±% the good circuits fall inside
    rows: [
      { gp:"Melbourne", err:+0.35 },
      { gp:"Barcelona", err:-0.51 },
      { gp:"Montreal",  err:-1.40 },
      { gp:"Monza",     err:+2.9,  outlier:true },
      { gp:"Shanghai",  err:+7.38, outlier:true, star:true }
    ]
  },

  // ---- B) offset calibration, GENERATED minimum-curvature lines (production regime) ----
  offsetBacktest: {
    regime: "generated minimum-curvature lines",
    mu: -0.39, sigma: 1.11, n: 4,
    rows: [
      { gp:"Shanghai",    err:-1.97, star:true },
      { gp:"Montreal",    err:+0.43 },
      { gp:"Spielberg",   err:+0.33 },
      { gp:"Silverstone", err:-0.35 }
    ]
  },

  // ---- the circuit that exposes the model's dominant failure mode (racing-line sensitivity) ----
  headline: {
    gp: "Shanghai",
    real: +7.38,        // experiment A, real line
    generated: -1.97,   // experiment B, generated line
    why: "Real GPS lines carry noisy, tight curvature that the solver has to spend grip on, while the generated minimum-curvature line is smoother than anything a driver produces. Same frozen physics, different line, different lap time. That is the sensitivity the Spa debrief takes apart, and Shanghai is where it shows up most cleanly.",
    defense: "The offset μ = −0.39% was calibrated on experiment B, the generated-line regime the live predictor actually runs in, where Shanghai reads −1.97% and sits in range. The +7.38% belongs to the other regime, which is a separate generalization test. The offset never saw that outlier, so a point it never touched cannot have contaminated it."
  }

};
