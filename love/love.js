(() => {
  "use strict";
  const $ = (s) => document.querySelector(s),
    form = $("#start"),
    pair = $("#pair"),
    choice = $("#journey"),
    other = $("#other"),
    nav = $("nav"),
    out = $("article"),
    remember = $("#remember"),
    status = $("#status");
  const E = QMEphemeris,
    C = QMCalendar,
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  const day = () => readingCivilDate(new Date(), zone);
  const esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const lines = (...s) =>
    s
      .filter(Boolean)
      .map((x) => "<p>" + x + "</p>")
      .join("");
  const block = (t, ...s) =>
    "<section><h3>" + t + "</h3>" + lines(...s) + "</section>";
  const detail = (t, ...s) =>
    "<details><summary>" + t + "</summary>" + lines(...s) + "</details>";
  const fmt = (d) =>
    new Date(d + "T12:00Z").toLocaleDateString("en-AU", {
      dateStyle: "full",
      timeZone: "UTC",
    });
  const key = "qm.love.v1.";
  function read(k, f) {
    try {
      return JSON.parse(localStorage.getItem(key + k)) ?? f;
    } catch {
      return f;
    }
  }
  function save(k, v) {
    try {
      if (v === null) localStorage.removeItem(key + k);
      else localStorage.setItem(key + k, JSON.stringify(v));
      return true;
    } catch {
      status.textContent = "Browser storage is unavailable.";
      return false;
    }
  }
  let saved = read("profiles", null);
  let date,
    people,
    stage,
    draft = "",
    page = 4;
  const zones = ["UTC", ...(Intl.supportedValuesOf?.("timeZone") || [zone])];
  choice.replaceChildren(...journeys.map(([s], i) => new Option(s, i)));
  choice.value = saved?.stage ?? 0;
  remember.checked = !!saved;
  pair.checked = !!saved?.profiles?.[1];
  function fill(id, p = {}) {
    for (const k of [
      "name",
      "birthDate",
      "birthTime",
      "birthZone",
      "birthPlace",
    ])
      $("#" + id + k).value = p[k] || "";
  }
  for (const [id, el] of [
    ["a", $("#people")],
    ["b", other],
  ]) {
    el.innerHTML =
      "<h3>" +
      (id === "a" ? "Your details" : "Their details") +
      "</h3>" +
      (id === "a"
        ? '<button type="button" id="import">Use active Quantum Merlin profile</button>'
        : "") +
      '<label>First name or nickname<input maxlength="40" id="' +
      id +
      'name"></label>' +
      '<label>Date of birth<input required type="date" min="1901-01-01" max="' +
      day() +
      '" id="' +
      id +
      'birthDate"></label>' +
      "<details><summary>Birth sky · optional</summary><p>For planets, lunar returns and a two-chart comparison, enter the recorded local time and the time zone of the birthplace.</p>" +
      '<label>Time of birth<input type="time" id="' +
      id +
      'birthTime"></label><label>Birth time zone<input list="zones" placeholder="Australia/Melbourne" id="' +
      id +
      'birthZone"></label><label>Birth city for houses (optional)<input list="cities" id="' +
      id +
      'birthPlace"></label></details>';
    fill(id, saved?.profiles?.[id === "a" ? 0 : 1]);
  }
  form.insertAdjacentHTML(
    "beforeend",
    '<datalist id="zones">' +
      zones.map((z) => "<option>" + z + "</option>").join("") +
      "</datalist>",
  );
  $("#import").onclick = () => {
    let p;
    try {
      p = QMProfiles.getActive();
    } catch {}
    if (!p?.dob) {
      status.textContent = "No active profile found on this device.";
      return;
    }
    fill("a", {
      name: p.displayName || p.name,
      birthDate: p.dob,
      birthTime: p.tob,
      birthPlace: p.pob,
      birthZone: p.timezone,
    });
    status.textContent = "Please check your imported details.";
  };
  const cities = document.createElement("datalist");
  cities.id = "cities";
  form.append(cities);
  for (const [key, v] of Object.entries(LOCATIONS))
    if (key !== "default") cities.append(new Option(v.name, v.name));
  $("#compare").onclick = () => {
    if (!+choice.value || +choice.value >= 7) choice.value = "1";
    pair.checked = true;
    toggle();
    form.querySelectorAll("details").forEach((d) => (d.open = true));
    $("#aname").focus();
  };
  function toggle() {
    const solo = +choice.value >= 7 || +choice.value === 0;
    $("#pairLabel").hidden = solo;
    if (solo) pair.checked = false;
    other.hidden = !pair.checked;
    other.querySelectorAll("input").forEach((x) => (x.disabled = other.hidden));
  }
  choice.onchange = pair.onchange = toggle;
  toggle();
  function input(id) {
    const p = {};
    for (const k of [
      "name",
      "birthDate",
      "birthTime",
      "birthZone",
      "birthPlace",
    ])
      p[k] = $("#" + id + k).value.trim();
    return p;
  }
  function model(p, i) {
    const { birthDate: d, birthTime: t, birthZone: z } = p;
    const cycles = calculateTemporalCycles(d, date, { timeZone: zone });
    const path = calculateLifePath(d);
    const m = {
      p,
      name: esc(p.name) || (i ? "Person two" : "You"),
      cycles,
      path,
      life: themes[reduceToSingleDigit(path, false)],
      theme: themes[cycles.personalDay],
      pillars: C.pillars(d, t, z),
    };
    if (t && z) {
      const at = E.instant(d, t, z);
      m.planets = E.chart(at).filter((x) => topics[x.body]);
      m.points = E.blackMoon(at, []).map((x) => ({
        ...x,
        body: "Lilith " + x.label,
      }));
      m.moon = E.resonance(p, date, zone);
    }
    return m;
  }
  function invitation() {
    const offset = people.reduce((n, m) => n + m.path, stage);
    return invitations[
      (Date.parse(date) / 86400000 + offset) % invitations.length
    ];
  }
  function promptToday() {
    return date && (Date.parse(date) / 86400000) % 3
      ? invitation()[1]
      : journeys[stage][2];
  }
  function daily() {
    const [a, b] = people;
    const sky = E.sky({}, date, zone);
    const j = journeys[stage];
    const lead =
      b && a.theme === b.theme
        ? "You share a theme today.<br>Take turns giving a different example of what it means to you."
        : b
          ? "Try " +
            a.theme[0].toLowerCase() +
            " alongside " +
            b.theme[0].toLowerCase() +
            ".<br>" +
            a.theme[1] +
            "<br>" +
            b.theme[1]
          : "Give yourself a few minutes with this question.";
    return (
      "<h2>" +
      (b ? "A Moment Together" : "A moment for you") +
      "</h2>" +
      fmt(date) +
      lines(C.phase(sky.phaseAngle) + " · local noon in " + esc(zone)) +
      people
        .map((m) =>
          block(
            m.name + " · " + m.theme[0],
            "Personal Day " + m.cycles.personalDay,
            m.theme[1],
            m.theme[2],
          ),
        )
        .join("") +
      block(j[0], lead, j[1], invitation()[0]) +
      '<button class="flip" id="flip"></button>' +
      block(
        b ? "A small gesture" : "One kindness",
        b ? a.theme[3] : a.life[1],
        "Keep in mind<br>" + (b || a).theme[4],
      ) +
      block(
        b ? "Our intention" : "My intention",
        b
          ? "We’ll each name one thing we can offer and one thing we need space for."
          : "I’ll give myself room to answer honestly.",
      ) +
      '<button id="write">Reflect in my journal</button>'
    );
  }
  const position = (x) => x.body + " · " + x.degree.toFixed(2) + "° " + x.sign;
  function chart(m) {
    const c = m.cycles,
      f = c.calculation,
      p = m.pillars,
      r = m.moon;
    return (
      block(m.name + " · Life Path " + m.path, m.life[0], m.life[2]) +
      detail(
        "Birthday cycles",
        "Year " +
          c.personalYear +
          " · Month " +
          c.personalMonth +
          " · Day " +
          c.personalDay,
        c.cycleStart + " to " + c.cycleEnd,
        f.formula,
        "Month " + f.monthFormula,
        "Day " + f.dayFormula,
        ...c.limitations.slice(0, 3),
      ) +
      detail(
        "Chinese zodiac and BaZi",
        "Lunar year · " + (p.lunar?.animal || "Unavailable"),
        ...["year", "month", "day", "hour"].map(
          (k) => k.toUpperCase() + " · " + (p[k]?.label || "Withheld"),
        ),
        "Solar terms set the year and month.<br>Clock time sets the hour.<br>Unresolved pillars stay blank.",
      ) +
      (m.planets
        ? detail(
            "Your birth sky",
            ...m.planets.map(position),
            r.birth && "Birth Moon · " + r.birth.phase,
            r.returnAt &&
              "Phase return · " +
                new Date(r.returnAt).toLocaleString("en-AU", {
                  timeZone: zone,
                }) +
                " " +
                esc(zone),
            ...m.points.map(position),
            "Black Moon Lilith is a mathematical lunar apogee.<br>The mean smooths motion, the osculating method uses an instantaneous orbit and interpolation estimates between apogees.<br>These can disagree.",
          )
        : "<p>Planetary positions need a birth time and time zone.</p>")
    );
  }
  function blueprint() {
    return (
      "<h2>Your Love Blueprint</h2>" +
      people.map(chart).join("") +
      "<h2>In your own words</h2><p>Optional reflections for you alone.<br>Answers reset when you leave this page of the reading.</p>" +
      reflections
        .map(([t, q, ...opts]) => {
          const practice = opts.pop();
          return (
            "<details><summary>" +
            t +
            "</summary><label>" +
            q +
            '<select class="answer"><option value="">Choose a reflection</option>' +
            opts.map((s) => "<option>" + s + "</option>").join("") +
            "</select></label><p hidden>" +
            practice +
            "</p></details>"
          );
        })
        .join("")
    );
  }
  function wheel(a, b) {
    const ring = (m, r, c) =>
      m.planets
        .map((p, i) => {
          const t = (p.longitude * Math.PI) / 180;
          return (
            '<circle cx="' +
            (120 + Math.sin(t) * (r + i * 4)) +
            '" cy="' +
            (120 - Math.cos(t) * (r + i * 4)) +
            '" r="4" fill="' +
            c +
            '"><title>' +
            m.name +
            " · " +
            position(p) +
            "</title></circle>"
          );
        })
        .join("");
    return (
      '<svg width="228" viewBox="0 0 240 240" role="img" aria-label="Two natal charts with Aries at the top, clockwise"><g stroke="#96765b" fill="none"><circle cx="120" cy="120" r="100"/><circle cx="120" cy="120" r="64"/></g>' +
      ring(a, 80, "#efd099") +
      ring(b, 42, "#fa91a7") +
      "</svg>" +
      lines(
        a.name + " · outer gold",
        b.name + " · inner rose",
        "Tropical longitude runs clockwise from Aries.<br>See Blueprint for each position.",
      )
    );
  }
  function connection() {
    const [a, b] = people;
    const heading = "<h2>Connection Blueprint</h2>";
    if (!b)
      return (
        heading +
        block(
          "Your next conversation",
          journeys[stage][2],
          a.life[2],
          a.theme[4],
        )
      );
    const u = a.pillars.lunar,
      v = b.pillars.lunar;
    let html =
      heading +
      LoveSky.view(a, b) +
      block(
        a.name + " &amp; " + b.name,
        "Life Paths " + a.path + " and " + b.path,
        a.life === b.life
          ? "You share a symbolic theme.<br>Where do you practise it differently?"
          : a.life[0] +
              " meets " +
              b.life[0] +
              ".<br>Try each question in turn.",
        a.life[2],
        a.life !== b.life && b.life[2],
        a.cycles.personalYear === b.cycles.personalYear
          ? "Shared Personal Year " + a.cycles.personalYear
          : "Different Personal Years · " +
              a.cycles.personalYear +
              " and " +
              b.cycles.personalYear,
        u && v && u.animal + " and " + v.animal + " · " + C.relation(u, v),
        "Animal relationships are traditional symbols.<br>How do your daily rhythms fit together?",
      );
    if (!a.planets || !b.planets)
      return (
        html + lines("The detailed wheel needs both recorded times and birth time zones.")
      );
    const contacts = E.transits(
      [...a.planets, ...a.points],
      [...b.planets, ...b.points],
    ).filter(
      (x) => ![x.natal, x.transiting].every((s) => s.startsWith("Lilith")),
    );
    return (
      html +
      wheel(a, b) +
      lines(
        "Close-up view of major aspects within 2° of exact alignment.<br>Read each pair in the same order as the names above.",
      ) +
      (contacts.length
        ? contacts
            .map((x) =>
              detail(
                x.natal + " · " + x.aspect + " · " + x.transiting,
                "Orb " + x.orb.toFixed(2) + "°",
                topics[x.natal.split(" ")[0]],
                x.natal !== x.transiting && topics[x.transiting.split(" ")[0]],
                ["square", "opposition"].includes(x.aspect)
                  ? "If your answers differ, try repeating each other’s words before you respond."
                  : "Find one answer you share and turn it into a small plan.",
              ),
            )
            .join("")
        : lines(
            "No close contacts in this set.<br>This says nothing about the quality of your connection.",
          ))
    );
  }
  function journal() {
    return (
      "<h2>My Love Journal</h2>" +
      lines(
        promptToday(),
        "Each saved entry is visible to anyone using this browser profile across all Love readings.",
      ) +
      '<label>Your private reflection<textarea rows="5" maxlength="4000">' +
      esc(draft) +
      '</textarea></label><button id="save">Save entry on this device</button>' +
      read("journal", [])
        .map((e, i) =>
          block(
            esc(e.date),
            esc(e.prompt),
            esc(e.text).replaceAll("\n", "<br>"),
            '<button data-remove="' + i + '">Delete entry</button>',
          ),
        )
        .join("")
    );
  }
  function show(n) {
    page = n;
    status.textContent = "";
    form.hidden = n !== 4;
    nav.hidden = n === 4;
    [...nav.children].forEach((el, i) =>
      el.setAttribute("aria-current", String(i === n)),
    );
    out.innerHTML = n === 4 ? "" : [daily, blueprint, connection, journal][n]();
    if (n === 0) {
      let back = false;
      const flip = $("#flip");
      function render() {
        flip.innerHTML =
          (back
            ? promptToday()
            : people[1]
              ? "Tonight’s conversation"
              : "Tonight’s reflection") +
          "<small>" +
          (back ? "Turn back" : "Turn over") +
          "</small>";
      }
      render();
      flip.onclick = () => {
        back = !back;
        render();
        flip.classList.remove("turn");
        void flip.offsetWidth;
        flip.classList.add("turn");
      };
      $("#write").onclick = () => show(3);
    }
    if (n === 1)
      out.querySelectorAll(".answer").forEach(
        (el) =>
          (el.onchange = () => {
            const p = el.parentElement.nextElementSibling;
            p.dataset.base ??= p.textContent;
            p.textContent = "Your answer · " + el.value;
            p.append(document.createElement("br"), p.dataset.base);
            p.hidden = !el.value;
          }),
      );
    if (n === 3) {
      $("textarea").oninput = (e) => (draft = e.target.value);
      $("#save").onclick = () => {
        if (!draft.trim()) return;
        if (
          save("journal", [
            { date, prompt: promptToday(), text: draft },
            ...read("journal", []),
          ])
        ) {
          draft = "";
          show(3);
          status.textContent = "Saved on this device.";
        }
      };
      out.querySelectorAll("[data-remove]").forEach(
        (el) =>
          (el.onclick = () => {
            if (
              confirm("Delete this journal entry?") &&
              save(
                "journal",
                read("journal", []).filter((_, i) => i !== +el.dataset.remove),
              )
            )
              show(3);
          }),
      );
    }
    const target = n === 4 ? choice : out;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
  [...nav.children].forEach((el, i) => (el.onclick = () => show(i)));
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && page !== 4 && page !== 3 && date !== day()) {
      date = day();
      people = people.map((m, i) => model(m.p, i));
      show(page);
    }
  });
  form.onsubmit = (e) => {
    e.preventDefault();
    date = day();
    stage = +choice.value;
    const profiles = pair.checked ? [input("a"), input("b")] : [input("a")];
    try {
      people = profiles.map(model);
    } catch {
      status.textContent =
        "Check the birth date, time and time zone. For uncertain or repeated clock times, leave the time blank.";
      form.querySelectorAll("details").forEach((d) => (d.open = true));
      return;
    }
    show(pair.checked ? 2 : 0);
    if (remember.checked || saved) {
      const next = remember.checked ? { stage, profiles } : null;
      if (save("profiles", next)) saved = next;
    }
  };
  $("#clear").onclick = () => {
    if (
      confirm(
        "Erase saved Love profiles and every Love journal entry on this device?",
      ) &&
      save("profiles", null) &&
      save("journal", null)
    )
      location.reload();
  };
  if ("serviceWorker" in navigator)
    navigator.serviceWorker
      .register("./sw.js")
      .catch(() => (status.textContent = "Offline access is unavailable."));
})();
