// Edition rules v1. Positions come from the shared tropical ephemeris.
const LoveSky = (() => {
  const aspects = {
    conjunction: 0,
    sextile: 60,
    square: 90,
    trine: 120,
    opposition: 180,
  };
  const limits = SoulSparkSynastry.ORBS;
  const gap = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
  const sets = [
    [
      "Emotional harmony",
      "Moon-Moon Moon-Venus Sun-Moon",
      "What helps you each feel understood?",
    ],
    [
      "Sexual chemistry",
      "Venus-Mars Mars-Mars Lilith-Mars",
      "What makes flirting feel welcome to you?",
      true,
    ],
    [
      "Magnetic attraction",
      "Pluto-Venus Lilith-Venus Venus-Ascendant Mars-Ascendant",
      "What caught your attention first?",
      true,
    ],
    [
      "Communication",
      "Mercury-Mercury Mercury-Moon Mercury-Sun",
      "Do you prefer a pause or an immediate reply?",
    ],
    [
      "Commitment themes",
      "Saturn-Sun Saturn-Moon Saturn-Venus Node-Sun Venus-Descendant",
      "What does keeping a promise look like to each of you?",
    ],
    [
      "Spiritual connection",
      "Neptune-Moon Neptune-Venus Node-Moon Node-Neptune",
      "Which places give you a sense of wonder?",
    ],
    [
      "Intensity",
      "Pluto-Mars Uranus-Mars Pluto-Moon Uranus-Venus Lilith-Pluto",
      "When does excitement become too much?",
      true,
    ],
  ];
  function sky(m) {
    const p = m.p,
      timed = !!m.planets;
    const at = timed
      ? QMEphemeris.instant(p.birthDate, p.birthTime, p.birthZone)
      : new Date(p.birthDate + "T12:00Z");
    const x = Object.fromEntries(
      QMEphemeris.chart(at).map((o) => [o.body, o.longitude]),
    );
    if (!timed) {
      delete x.Moon;
      return x;
    }
    x.Node = QMEphemeris.lunarPoints(at).northNode;
    x.Lilith = m.points.find((v) => v.label === "Mean")?.longitude;
    const loc = QMEphemeris.birthLocation(p.birthPlace);
    if (loc) {
      const asc = QMEphemeris.chartAngles(at, loc, x.Sun, x.Moon).ascendant;
      if (Number.isFinite(asc)) {
        x.Ascendant = asc;
        x.Descendant = (asc + 180) % 360;
      }
    }
    return x;
  }
  function score(a, b) {
    return sets.map(([name, list, question, heat]) => {
      let checked = 0,
        total = 0,
        sum = 0,
        weight = 0,
        rows = [];
      for (const [i, pair] of list.split(" ").entries()) {
        const [l, r] = pair.split("-");
        for (const [u, v] of l === r
          ? [[l, r]]
          : [
              [l, r],
              [r, l],
            ]) {
          total++;
          if (!Number.isFinite(a[u]) || !Number.isFinite(b[v])) continue;
          checked++;
          const d = gap(a[u], b[v]);
          for (const [type, angle] of Object.entries(aspects)) {
            const orb = Math.abs(d - angle);
            if (orb >= limits[type]) continue;
            const w = i === 0 ? 2 : 1;
            const strength = 1 - orb / limits[type];
            const tone = heat
              ? 1
              : {
                  square: -1,
                  opposition: -0.75,
                  sextile: 0.8,
                  trine: 1,
                  conjunction: 0.9,
                }[type];
            const value = heat ? 100 * strength : 50 + 50 * tone * strength;
            sum += w * value;
            weight += w;
            rows.push({ u, v, d, type, orb, w, value });
          }
        }
      }
      return {
        name,
        question,
        heat,
        rows,
        checked,
        total,
        value: weight ? sum / weight : null,
      };
    });
  }
  function view(a, b) {
    const x = sky(a),
      y = sky(b),
      partial = !a.planets || !b.planets;
    const results = score(x, y);
    const pct = (n) => (n === null ? "No close contact" : Math.round(n) + "%");
    const total = (heat) => {
      const hits = results.filter((r) => !!r.heat === heat && r.value !== null);
      return hits.length >= 2
        ? pct(hits.reduce((s, r) => s + r.value, 0) / hits.length)
        : "Limited data";
    };
    let html =
      '<section class="match"><small>' +
      (partial ? "DATE-ONLY ESTIMATE" : "NATAL SYNASTRY") +
      "</small><h2>" +
      a.name +
      " ♡ " +
      b.name +
      '</h2><div class="duo"><div>Attraction<strong>' +
      total(true) +
      "</strong></div><div>Harmony<strong>" +
      total(false) +
      "</strong></div></div><p>Astrological scores describe chart patterns.<br>They cannot measure someone’s feelings or predict success.</p></section>";
    if (partial)
      html +=
        "<p>Missing time or zone means a noon UTC sample for that person.<br>Positions and scores may shift.<br>Their Moon, nodes, Lilith and angles are excluded.</p>";
    if (x.Ascendant == null || y.Ascendant == null)
      html +=
        "<p>For both rising signs and houses, select each birth city and supply both local times and zones in Details.</p>";
    html +=
      "<details><summary>How the percentages work</summary><p>Attraction averages chemistry, magnetism and intensity.<br>Harmony averages the other four themes.<br>Each needs at least two themes with contacts.<br>Missing themes are omitted.</p><p>Each pair is checked both ways, once for identical bodies.<br>The first listed pair carries double weight.<br>Only contacts inside these limits contribute.</p>" +
      Object.entries(limits)
        .map(([k, v]) => k + " " + aspects[k] + "° · limit " + v + "°")
        .join("<br>") +
      "<p>Strength = 1 minus orb divided by limit.<br>Attraction uses 100 × strength.<br>Harmony uses 50 + 50 × strength × tone.<br>Trine +1, conjunction +0.9, sextile +0.8, opposition −0.75 and square −1.<br>Each theme uses the weighted mean before rounding.</p><p>These are Quantum Merlin scoring choices.<br>Node uses the instantaneous north node.<br>Only mean Lilith scores so one point never gets three votes.</p></details>";
    results.forEach((r, i) => {
      html +=
        "<details><summary>" +
        r.name +
        " · " +
        (r.checked ? pct(r.value) : "Unavailable") +
        "</summary>" +
        r.checked +
        " of " +
        r.total +
        " pairs checked<p>" +
        sets[i][1].split(" ").join(" · ") +
        "</p>" +
        r.rows
          .map(
            (o) =>
              "<p>" +
              a.name +
              " · " +
              o.u +
              " " +
              x[o.u].toFixed(2) +
              "°<br>" +
              b.name +
              " · " +
              o.v +
              " " +
              y[o.v].toFixed(2) +
              "°<br>" +
              o.type +
              " · " +
              o.d.toFixed(2) +
              "° apart<br>Orb " +
              o.orb.toFixed(2) +
              "° · " +
              o.value.toFixed(1) +
              "% × " +
              o.w +
              "</p>",
          )
          .join("") +
        "<p>" +
        r.question +
        "</p></details>";
    });
    if (!partial) {
      const angle = gap(x.Moon - x.Sun, y.Moon - y.Sun);
      html +=
        "<section><h3>Lunar resonance · " +
        pct(100 * (1 - angle / 180)) +
        "</h3>" +
        a.name +
        " · " +
        a.moon.birth.phase +
        "<br>" +
        b.name +
        " · " +
        b.moon.birth.phase +
        "<p>Phase difference " +
        angle.toFixed(2) +
        "°<br>100% at the same phase and 0% at opposite phases.<br>Shown separately from both scores.</p></section>";
      for (const [m, n, s, t] of [
        [a, b, x, y],
        [b, a, y, x],
      ]) {
        html +=
          "<details><summary>" +
          m.name +
          " · Lilith contacts</summary>" +
          m.points
            .map(
              (p) =>
                "<p>" +
                p.label +
                " · " +
                p.longitude.toFixed(2) +
                "°<br>" +
                ["Venus", "Mars", "Pluto"]
                  .map(
                    (k) =>
                      n.name +
                      " · " +
                      k +
                      " " +
                      gap(p.longitude, t[k]).toFixed(2) +
                      "° apart",
                  )
                  .join("<br>") +
                "</p>",
            )
            .join("") +
          "</details>";
        if (s.Ascendant != null) {
          const house = (k) =>
            ((Math.floor(t[k] / 30) - Math.floor(s.Ascendant / 30) + 12) % 12) +
            1;
          html +=
            "<details><summary>" +
            m.name +
            " · Whole Sign houses</summary>Ascendant " +
            s.Ascendant.toFixed(2) +
            "°<br>Descendant " +
            s.Descendant.toFixed(2) +
            "°<p>" +
            n.name +
            " placements by house</p>" +
            [7, 12]
              .map(
                (h) =>
                  "House " +
                  h +
                  " · " +
                  (["Sun", "Moon", "Venus", "Mars", "Saturn", "Neptune", "Node"]
                    .filter((k) => house(k) === h)
                    .join(", ") || "None in this set"),
              )
              .join("<br>") +
            "<p>House overlays give context only.<br>The Descendant is the partnership angle used for scoring.</p></details>";
        }
      }
    }
    return html;
  }
  return { view, score, gap };
})();
