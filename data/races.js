/* contactPatch: single source of truth for calls. Edit THIS, the site re-renders.
   Lifecycle state: upcoming | locked | scored | abstention.
   verdict (scored): hit | miss | strong | void, the scale the protocol itself declares.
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
   src = where the real time came from. Spa and Budapest were scored on the day against FastF1.
   By the end of November the archive FastF1 reads answered every request with HTTP 401, so the
   rounds from Zandvoort on use "official" (the classification, read through Jolpica; OpenF1 has
   the same lap to the millisecond) or "OpenF1" (Lusail, before the classification carried times).
   base = the baseline's own sealed call for that round (2025 pole x 1.0323), scored the same way.
   wouldBe = a void round's error against the lap that took pole. On the record, never scored.
   preimage = the released commitment file in the repo. Set it only once that file is public.
   analysis = the written analysis of the round, a PDF path such as "analysis/R13_Monza.pdf". The debrief
   page shows it in a viewer; empty or absent = the "in preparation" placeholder.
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
  /* the written analysis of the whole season, a PDF path such as "analysis/season-2026.pdf", shown on
     debrief.html?gp=Season. Empty string = the "in preparation" placeholder. */
  seasonAnalysis: "",
  calls: [
    { season:2026, round:9, name:"British GP", label:"Silverstone", venue:"Silverstone",
      state:"abstention", link:"#build", sessionDateLocal:"2026-07-04",
      note:"No call. The pipeline wasn't frozen yet, so there was nothing honest to post." },

    { season:2026, round:10, name:"Belgian GP", label:"Spa-Francorchamps", venue:"Spa",
      state:"scored", verdict:"strong", link:"debrief.html?gp=Spa", key:"Spa", tool:"predict_race.py", sha:"03ea1c08",
      pole:"1:41.999", real:"1:44.361", driver:"Antonelli", err:"−2.26% = 2.04σ", src:"FastF1",
      preimage:"predictions/spa-2026/commitment.txt",
      sessionDateLocal:"2026-07-18",
      note:"Called 1:41.999, real 1:44.361 (Antonelli). The debrief takes the 2.36 s apart. Top speed was the one thing it got right, +1.2%." },

    { season:2026, round:11, name:"Hungarian GP", label:"Budapest", venue:"Hungaroring",
      state:"scored", verdict:"strong", link:"debrief.html?gp=Budapest", key:"Budapest", tool:"predict_race.py", sha:"b22f8479",
      pole:"1:13.613", real:"1:17.207", driver:"Norris", err:"−4.65% = 4.19σ", src:"FastF1",
      preimage:"predictions/budapest-2026/commitment.txt",
      sessionDateLocal:"2026-07-25",
      note:"Called 1:13.613, real 1:17.207 (Norris). Posted as a test of what went wrong at Spa. It answered the question, just not the way we wanted. Top speed missed too: 331 real against roughly 319." },

    /* ---- the sealed season: nine calls committed in one act on 30 July ---- */
    { season:2026, round:12, name:"Dutch GP", label:"Zandvoort", venue:"Zandvoort",
      state:"scored", verdict:"void", sha:"c22410ae", key:"Zandvoort", tool:"predict_v2.py", sessionDateLocal:"2026-08-22", link:"debrief.html?gp=Zandvoort",
      pole:"1:16.585", real:"1:11.163", driver:"Norris", wouldBe:"+7.62%", src:"official",
      base:{ call:"1:10.880", err:"−0.40%", verdict:"void" },
      note:"Void under the wet rule: rain was flagged in Q1 and Q2. Norris took pole on softs in a dry Q3, and against that lap the call would have been +7.62%, a strong miss, while the baseline would have hit at −0.40%. The rule is mechanical, so both stay void. This time it worked in the model's favour." },

    { season:2026, round:13, name:"Italian GP", label:"Monza", venue:"Monza",
      state:"scored", verdict:"hit", sha:"a53f99f0", key:"Monza", tool:"predict_v2.py", sessionDateLocal:"2026-09-05", link:"debrief.html?gp=Monza",
      pole:"1:21.552", real:"1:21.786", driver:"Gasly", err:"−0.29% = 0.20σ", src:"official",
      base:{ call:"1:21.337", err:"−0.55%", verdict:"hit" },
      note:"Called 1:21.552, real 1:21.786 (Gasly). Inside σ at −0.29%, the closest call so far. The baseline hit too, at −0.55%, so the physics took this round of the head-to-head." },

    { season:2026, round:14, name:"Spanish GP", label:"Madrid", venue:"Madrid",
      state:"abstention", key:"Madrid", sessionDateLocal:"2026-09-12", link:"#build",
      note:"Brand-new circuit, no prior session to build a line from, so it is left out of the sealed set rather than improvised into it. Declared, not forgotten." },

    { season:2026, round:16, name:"Malaysian GP", label:"Kuala Lumpur", venue:"Kuala Lumpur",
      state:"abstention", key:"KualaLumpur", sessionDateLocal:"2026-10-03", link:"#build",
      note:"New venue, no prior qualifying session, so the line has nothing to build from. Same rule as Madrid: no call rather than an invented one." },

    { season:2026, round:15, name:"Azerbaijan GP", label:"Baku", venue:"Baku",
      state:"scored", verdict:"miss", sha:"93a5e00a", key:"Baku", tool:"predict_v2.py", sessionDateLocal:"2026-09-25", link:"debrief.html?gp=Baku",
      pole:"1:45.736", real:"1:42.526", driver:"Russell", err:"+3.13% = 2.21σ", src:"official",
      base:{ call:"1:44.383", err:"+1.81%", verdict:"miss" },
      note:"Called 1:45.736, real 1:42.526 (Russell). The model was 3.13% slow: outside σ, inside its own 95% band. The baseline missed too, by less (+1.81%)." },

    { season:2026, round:17, name:"Singapore GP", label:"Singapore", venue:"Marina Bay",
      state:"scored", verdict:"hit", sha:"9d7a2441", key:"Singapore", tool:"predict_v2.py", sessionDateLocal:"2026-10-10", link:"debrief.html?gp=Singapore",
      pole:"1:30.350", real:"1:31.373", driver:"Verstappen", err:"−1.12% = 0.79σ", src:"official",
      base:{ call:"1:32.038", err:"+0.73%", verdict:"hit" },
      note:"Called 1:30.350, real 1:31.373 (Verstappen). Inside σ at −1.12% on a street circuit. The baseline also hit and was closer (+0.73%), so the round went to the baseline." },

    { season:2026, round:18, name:"United States GP", label:"Austin", venue:"Austin",
      state:"scored", verdict:"miss", sha:"23b6aac1", key:"Austin", tool:"predict_v2.py", sessionDateLocal:"2026-10-24", link:"debrief.html?gp=Austin",
      pole:"1:36.667", real:"1:34.035", driver:"Antonelli", err:"+2.80% = 1.98σ", src:"official",
      base:{ call:"1:35.498", err:"+1.56%", verdict:"miss" },
      note:"Called 1:36.667, real 1:34.035 (Antonelli). The model was 2.80% slow: outside σ, inside the 95% band. The baseline missed as well, by less (+1.56%)." },

    { season:2026, round:19, name:"Mexico City GP", label:"Mexico City", venue:"Mexico City",
      state:"scored", verdict:"miss", sha:"65696ac7", key:"Mexico", tool:"predict_v2.py", sessionDateLocal:"2026-10-31", link:"debrief.html?gp=Mexico",
      pole:"1:15.171", real:"1:16.514", driver:"Hamilton", err:"−1.76% = 1.24σ", src:"official",
      base:{ call:"1:18.027", err:"+1.98%", verdict:"miss" },
      note:"Called 1:15.171, real 1:16.514 (Hamilton). The model was 1.76% fast: outside σ, inside the 95% band. The baseline missed by more (+1.98%), so the physics took this round of the head-to-head." },

    { season:2026, round:20, name:"São Paulo GP", label:"São Paulo", venue:"Interlagos",
      state:"scored", verdict:"void", sha:"e74b1d0a", key:"SaoPaulo", tool:"predict_v2.py", sessionDateLocal:"2026-11-07", link:"debrief.html?gp=SaoPaulo",
      pole:"1:11.249", real:"1:26.745", driver:"Russell, Q2", src:"official",
      base:{ call:"1:11.756", verdict:"void" },
      note:"Void under the wet rule. Qualifying ran wet, with two red flags, and the pole lap was on intermediates: Norris, 1:27.470. The fastest lap of the session was Russell's 1:26.745 in Q2, also on intermediates. Void for the baseline too." },

    { season:2026, round:21, name:"Las Vegas GP", label:"Las Vegas", venue:"Las Vegas",
      state:"abstention", key:"LasVegas", sessionDateLocal:"2026-11-20", link:"debrief.html?gp=LasVegas",
      real:"1:33.893", driver:"Antonelli", src:"official",
      base:{ call:"1:51.420", err:"+18.67%", verdict:"strong" },
      /* Friday night local = Sat 2026-11-21 04:00 UTC. Lock by the UTC start, not this date. */
      note:"No call. The 2025 reference session ran wet, pole set on intermediates, and from v3 a wet reference refuses to produce a prediction rather than building a dry line from a wet lap. The baseline kept its own call here, built on that wet pole, and missed by +18.67% (1:51.420 against Antonelli's 1:33.893). That result is reported on its own, outside the head-to-head." },

    { season:2026, round:22, name:"Qatar GP", label:"Lusail", venue:"Lusail",
      state:"scored", verdict:"strong", sha:"f2819e82", key:"Lusail", tool:"predict_v2.py", sessionDateLocal:"2026-11-28", link:"debrief.html?gp=Lusail",
      pole:"1:28.282", real:"1:21.695", driver:"Russell", err:"+8.06% = 5.70σ", src:"OpenF1",
      base:{ call:"1:21.951", err:"+0.31%", verdict:"hit" },
      note:"Called 1:28.282, real 1:21.695 (Russell). At +8.06% it lands far outside the call's own 95% band: a strong miss, and under the declared rule the trigger for the next re-freeze. The baseline hit at +0.31%. Abu Dhabi was sealed in July and is scored as committed." },

    /* ---- the season ahead. Quali date from the official calendar. ---- */
    { season:2026, round:23, name:"Abu Dhabi GP", label:"Abu Dhabi", venue:"Yas Marina",
      state:"scored", verdict:"strong", sha:"9af74c91", key:"AbuDhabi", tool:"predict_v2.py", sessionDateLocal:"2026-12-05", link:"debrief.html?gp=AbuDhabi",
      pole:"1:27.673", real:"1:23.956", driver:"Hadjar", err:"+4.43% = 3.13σ", src:"official",
      base:{ call:"1:24.862", err:"+1.08%", verdict:"miss" },
      note:"Called 1:27.673, real 1:23.956 (Hadjar). At +4.43% it lands outside the call's own 95% band: a strong miss. The baseline missed as well, by less (+1.08%)." }
  ]
};
