/* contactPatch: single source of truth for calls. Edit THIS, the site re-renders.
   Lifecycle state: upcoming | locked | scored | abstention.
   verdict (scored): hit | miss | strong | void — the scale the protocol itself declares.
   hit = inside ±σ. miss = outside σ but inside the 95% band (v1: 2σ), i.e. inside the
   scatter the call itself published. strong = outside the 95% band, which triggers the
   next declared re-freeze. Collapsing miss and strong into one red chip would say a
   2.0σ near-band result and a 4.2σ blowout are the same thing, and they are not.
   CP.verdicts below is the single map every page renders from.
   Adding a race = add an object. Scoring one = flip state to 'scored' + fill result.
   sessionDateLocal = calendar date of the QUALIFYING session AT THE TRACK, which is what a
   reader wants to see. It is display-only and is NOT the lock deadline: Las Vegas runs Friday
   night local, so its session starts the following day in UTC. The lock always goes by the UTC
   session start in the repo's SEASON-RUNBOOK.md, never by this field.
   key = the circuit identifier the repo uses (predict_v2.py CIRCUITS / the lock manifest), so the
   site and the model speak one name. tool = which script reproduces that call: Spa and Budapest
   were made by the archived v1 path, everything from Zandvoort on runs v4, and the two scripts
   do NOT accept each other's circuits. Pages render the command from this field so a rolled-over
   race can never print one that fails.
   The homepage/nav/track-record all read from here, so nothing race-specific is hardcoded. */
window.CP = {
  season: 2026,
  verdicts: {
    hit:    { cls:"hit",    label:"Hit",         short:"Hit" },
    miss:   { cls:"miss",   label:"Miss · in band", short:"Miss" },
    strong: { cls:"strong", label:"Strong miss", short:"Strong" },
    void:   { cls:"abst",   label:"Void",        short:"Void" }
  },
  repo: "https://github.com/luismaydana/contactPatch",
  /* the origin-story video on the homepage. Empty string = the "not yet available" card.
     Paste the YouTube video ID here (just the ID, not the full URL) once it's uploaded. */
  storyVideo: "",
  calls: [
    { season:2026, round:9, name:"British GP", label:"Silverstone", venue:"Silverstone",
      state:"abstention", link:"#build", sessionDateLocal:"2026-07-04",
      note:"No call. The pipeline wasn't frozen yet, so there was nothing honest to post." },

    { season:2026, round:10, name:"Belgian GP", label:"Spa-Francorchamps", venue:"Spa",
      state:"scored", verdict:"strong", link:"debrief.html?gp=Spa", key:"Spa", tool:"predict_race.py", sha:"03ea1c08",
      pole:"1:41.999", real:"1:44.361", driver:"Antonelli", err:"−2.26% = 2.04σ",
      sessionDateLocal:"2026-07-18",
      note:"Called 1:41.999, real 1:44.361 (Antonelli). The debrief takes the 2.36 s apart. Top speed was the one thing it got right, +1.2%." },

    { season:2026, round:11, name:"Hungarian GP", label:"Budapest", venue:"Hungaroring",
      state:"scored", verdict:"strong", link:"debrief.html?gp=Budapest", key:"Budapest", tool:"predict_race.py", sha:"b22f8479",
      pole:"1:13.613", real:"1:17.207", driver:"Norris", err:"−4.65% = 4.19σ",
      sessionDateLocal:"2026-07-25",
      note:"Called 1:13.613, real 1:17.207 (Norris). Posted as a test of what went wrong at Spa. It answered the question, just not the way we wanted. Top speed missed too: 331 real against roughly 319." },

    /* ---- the season ahead. Not run yet; quali dates from the official calendar. ---- */
    { season:2026, round:12, name:"Dutch GP", label:"Zandvoort", venue:"Zandvoort",
      state:"locked", sha:"c22410ae", key:"Zandvoort", tool:"predict_v2.py", sessionDateLocal:"2026-08-22", link:"predict.html?gp=Zandvoort",
      note:"First one back after the summer break, and the first call under the re-frozen model. The banked corners stay unmodeled, a measured ~0.3 s limitation, declared." },

    { season:2026, round:13, name:"Italian GP", label:"Monza", venue:"Monza",
      state:"locked", sha:"a53f99f0", key:"Monza", tool:"predict_v2.py", sessionDateLocal:"2026-09-05", link:"predict.html?gp=Monza",
      note:"V_CAP anchor frozen. A call can be locked before quali." },

    { season:2026, round:14, name:"Spanish GP", label:"Madrid", venue:"Madrid",
      state:"abstention", key:"Madrid", sessionDateLocal:"2026-09-12", link:"#build",
      note:"Brand-new circuit, no prior session to build a line from, so it is left out of the sealed set rather than improvised into it. Declared, not forgotten." },

    { season:2026, round:16, name:"Malaysian GP", label:"Kuala Lumpur", venue:"Kuala Lumpur",
      state:"abstention", key:"KualaLumpur", sessionDateLocal:"2026-10-03", link:"#build",
      note:"New venue, no prior qualifying session, so the line has nothing to build from. Same rule as Madrid: no call rather than an invented one." },

    { season:2026, round:15, name:"Azerbaijan GP", label:"Baku", venue:"Baku",
      state:"locked", sha:"93a5e00a", key:"Baku", tool:"predict_v2.py", sessionDateLocal:"2026-09-25", link:"predict.html?gp=Baku",
      note:"Callable since the re-freeze: the line comes from the 2025 pole lap now, no survey map needed." },

    { season:2026, round:17, name:"Singapore GP", label:"Singapore", venue:"Marina Bay",
      state:"locked", sha:"9d7a2441", key:"Singapore", tool:"predict_v2.py", sessionDateLocal:"2026-10-10", link:"predict.html?gp=Singapore",
      note:"Street circuit, but the 2025 session is on record, and that is all the model asks for." },

    { season:2026, round:18, name:"United States GP", label:"Austin", venue:"Austin",
      state:"locked", sha:"23b6aac1", key:"Austin", tool:"predict_v2.py", sessionDateLocal:"2026-10-24", link:"predict.html?gp=Austin",
      note:"V_CAP anchor frozen. A call can be locked before quali." },

    { season:2026, round:19, name:"Mexico City GP", label:"Mexico City", venue:"Mexico City",
      state:"locked", sha:"65696ac7", key:"Mexico", tool:"predict_v2.py", sessionDateLocal:"2026-10-31", link:"predict.html?gp=Mexico",
      note:"Anchor frozen. The 2,200 m of altitude enters through air density, measured rather than assumed." },

    { season:2026, round:20, name:"São Paulo GP", label:"São Paulo", venue:"Interlagos",
      state:"locked", sha:"e74b1d0a", key:"SaoPaulo", tool:"predict_v2.py", sessionDateLocal:"2026-11-07", link:"predict.html?gp=SaoPaulo",
      note:"Anchor frozen. A call can be locked before quali." },

    { season:2026, round:21, name:"Las Vegas GP", label:"Las Vegas", venue:"Las Vegas",
      state:"abstention", key:"LasVegas", sessionDateLocal:"2026-11-20", link:"#build",
      /* Friday night local = Sat 2026-11-21 04:00 UTC. Lock by the UTC start, not this date. */
      note:"No call. The 2025 reference session ran wet, pole set on intermediates, and from v3 a wet reference refuses to produce a prediction rather than building a dry line from a wet lap." },

    { season:2026, round:22, name:"Qatar GP", label:"Lusail", venue:"Lusail",
      state:"locked", sha:"f2819e82", key:"Lusail", tool:"predict_v2.py", sessionDateLocal:"2026-11-28", link:"predict.html?gp=Lusail",
      note:"Callable from the 2025 session." },

    { season:2026, round:23, name:"Abu Dhabi GP", label:"Abu Dhabi", venue:"Yas Marina",
      state:"locked", sha:"9af74c91", key:"AbuDhabi", tool:"predict_v2.py", sessionDateLocal:"2026-12-05", link:"predict.html?gp=AbuDhabi",
      note:"Season closer, callable from the 2025 session." }
  ]
};
