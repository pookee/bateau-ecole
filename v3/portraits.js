/* Illustrations V3. Les sources, les textes alternatifs et les commandes des
   écrans restent ceux du jeu. Aucun dessin ne porte de donnée de classe. */
(() => {
  if (document.documentElement.dataset.version !== "v3" || document.getElementById("v3-aplats")) return;

  // On réduit le grain, pose les tons francs, puis réencre seulement le bord
  // sombre des contours d'origine. Le dernier masque garde les transparences.
  function aplats(id, tons, grain) {
    const [r, g, b] = tons.map(canal => canal.map(n => (n / 255).toFixed(3)).join(" "));
    return `<filter id="${id}" color-interpolation-filters="sRGB">
      ${grain ? `<feGaussianBlur stdDeviation="${grain}" edgeMode="duplicate"/>
        <feComposite in2="SourceGraphic" operator="arithmetic" k2=".62" k3=".38"/>` : ""}
      <feColorMatrix type="saturate" values="1.18"/>
      <feComponentTransfer result="papier">
        <feFuncR type="discrete" tableValues="${r}"/>
        <feFuncG type="discrete" tableValues="${g}"/>
        <feFuncB type="discrete" tableValues="${b}"/>
      </feComponentTransfer>
      <feConvolveMatrix in="SourceGraphic" order="3" kernelMatrix="0 1 0 1 -4 1 0 1 0" divisor="1.4" preserveAlpha="true"/>
      <feColorMatrix values="0 0 0 0 .025  0 0 0 0 .10  0 0 0 0 .23  .21 .62 .07 0 0"/>
      <feComposite in2="papier" operator="atop"/>
    </filter>`;
  }
  const defs = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  defs.id = "v3-aplats";
  defs.setAttribute("aria-hidden", "true");
  defs.setAttribute("focusable", "false");
  defs.style.cssText = "position:absolute;width:0;height:0;pointer-events:none";
  defs.innerHTML = "<defs>" +
    aplats("v3-carnet", [
      [15, 52, 98, 148, 207, 250, 255],
      [34, 62, 99, 145, 185, 224, 253],
      [59, 86, 111, 135, 174, 207, 247]
    ], 1.1) +
    aplats("v3-figurine", [
      [15, 58, 114, 173, 234, 255],
      [28, 63, 107, 157, 213, 252],
      [54, 82, 114, 150, 195, 247]
    ], 0) + "</defs>";
  document.body.append(defs);

  // Chaque grade a son gréement. Les saisons changent la livrée et l'emblème.
  //                 coque   pavillon  toile   revers  ciel    lagon   large
  const couleurs = {
    base:       "12609e eb4930 fff8d8 facd77 50bef5 25d5db 0879c4",
    automne:    "a34129 e34a21 ffd760 ed8737 ffb865 52bfc3 157d99",
    halloween:  "643785 992997 ffb62c ee6826 493784 567cd5 302879",
    noel:       "097555 e02b36 ffefb4 f79c58 244f83 32aeae 115b89",
    hiver:      "2373b8 4759cd f3ffff 97d8fc 90d4fa 6ad6f1 1f85cb",
    carnaval:   "823dba e53183 ffe25d f68d35 b18aff 54dddb 4453b9",
    printemps:  "008d74 ec4881 fff9e7 ffb2ab 8ee3cf 49d9bd 0693ac",
    oeufs:      "7a57b9 de4ca5 fff4c7 ffafa8 e3b6f3 61d3db 526fdb",
    ete:        "078f9e ef491b fffff1 ffc34b 69d8f6 06d9c7 0092c5"
  };
  const encre = "#122e55", or = "#ffbc29", lumiere = "#fff3a1";
  const trait = (d, fond = "none", bord = encre, ep = 3) =>
    `<path d="${d}" fill="${fond}" stroke="${bord}" stroke-width="${ep}"/>`;
  const forme = (d, fond) => trait(d, fond, "none");
  const rond = (x, y, r, fond) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fond}"/>`;
  const place = (x, y, s, dessin) => `<g transform="translate(${x} ${y}) scale(${s})">${dessin}</g>`;
  const repete = (n, dessin) => Array.from({length: n}, (_, i) =>
    `<g transform="rotate(${i * 360 / n})">${dessin}</g>`).join("");
  const etoile = "M0 -21L5 -5L18 0L5 5L0 21L-5 5L-18 0L-5 -5Z";
  const insignes = {
    base: rond(0, 0, 13, "#0b71a8") + rond(0, 0, 9, "#fff") +
      trait(etoile, "#fa4930", encre, 1.5) + forme("M0 -20V0L17 0L5 -5Z", or),
    automne: forme("M1 21L-3 10Q-18 10 -21 -7L-10 -5L-12 -19L-2 -12L7 -22L11 -8L21 -10Q20 5 1 11L4 20Z", "#d93621") +
      trait("M0 10L4 -11M0 6L-10 -4M1 4L12 -3", "none", or, 2),
    halloween: trait("M0 -10Q-2 -19 6 -19", "none", encre, 5) +
      trait("M0 -12C25 -22 27 19 0 15C-28 19 -24 -22 0 -12Z", "#ff7212", encre, 2) +
      forme("M-15 -1L-9 -7L-4 0ZM15 -1L9 -7L4 0ZM-12 4L-4 7L0 4L4 7L12 4Q0 21 -12 4", encre),
    noel: forme("M-3 12H3V20H-3Z", "#963414") +
      forme("M0 -19L12 -4H7L17 5H10L21 15H-21L-10 5H-17L-7 -4H-12Z", "#078260") +
      place(0, -16, .4, forme(etoile, or)) + rond(-6, 2, 3, "#ff3a22") + rond(5, 9, 3, or),
    hiver: repete(6, trait("M0 0V-20M-5 -15L0 -10L5 -15", "none", "#147cc9", 3.5)),
    carnaval: trait("M0 -4Q10 -15 21 -12Q19 11 8 10L0 6L-8 10Q-19 11 -21 -12Q-10 -15 0 -4Z", "#d72c95", encre, 2) +
      forme("M4 2Q8 -5 15 -4Q11 4 4 2M-4 2Q-8 -5 -15 -4Q-11 4 -4 2", "#fff") + place(0, -8, .45, forme(etoile, or)),
    printemps: repete(5, forme("M0 0C-22 -18 -3 -23 0 -17C3 -23 22 -18 0 0", "#fb5181")) + rond(0, 0, 6, or),
    oeufs: trait("M0 -19C13 -19 27 18 0 18C-27 18 -13 -19 0 -19Z", "#ff629c", "#643785", 2) +
      trait("M-13 0L-7 -5L0 0L7 -5L13 0M-12 8H12", "none", "#fff29b", 4),
    ete: repete(8, forme("M-3 -13L0 -22L3 -13Z", "#ee5418")) + rond(0, 0, 10.5, "#ff971a")
  };

  function voilier(n, theme, [coque, drapeau, toile, pli]) {
    const jonque = n === 3, galion = n === 4, nef = n === 5;
    const flanc = !n && theme === "base" ? "#ee4c2c" : coque;
    const embleme = insignes[theme];
    function mat(x, y, s) {
      return trait(`M${x} 186V${y}`, "none", encre, 7) + trait(`M${x} 184V${y}`, "none", "#b46525", 3) +
        place(x, y, s, trait("M0 2C-18 -9 -27 13 -48 4Q-43 12 -37 13L-45 21C-27 26 -18 8 0 19Z", drapeau, encre, 2.7) +
          forme("M-6 3Q-14 3 -23 8L-11 6L-6 12Z", "#fff5b4") +
          rond(0, 0, 5, encre) + rond(0, 0, 3, or));
    }
    // Deux pans nets, une ralingue et une vergue qui suit le cintre de la voile.
    function carre(x, y, s, signe) {
      return place(x, y, s,
        trait("M-44 -35Q7 -42 39 -33Q65 -3 43 36Q10 19 -51 34Q-28 -2 -44 -35Z", pli) +
        forme("M-37 -34Q6 -38 38 -32Q51 -12 44 14Q20 6 -30 20Q-21 -10 -37 -34Z", toile) +
        forme("M-29 -31Q-6 -36 32 -30L28 -26Q4 -29 -26 -24Z", "#fff9") +
        trait("M-51 -34Q6 -42 46 -32", "none", encre, 7) +
        trait("M-51 -35Q6 -43 46 -33", "none", "#c4802d", 3) + signe);
    }
    function eventail(x, y, s, signe) {
      return place(x, y, s, trait("M-37 -66Q21 -62 49 55Q-7 36 -53 58Q-25 9 -37 -66Z", pli) +
        forme("M-35 -64Q16 -54 42 39Q-8 26 -38 41Q-23 4 -35 -64Z", toile) +
        trait("M-42 -54Q-12 -56 0 -43M-40 -32Q-4 -38 17 -17M-40 -9Q8 -15 30 6M-43 15Q4 6 39 29M-51 40Q-6 25 43 46", "none", "#a14b1d", 3.7) +
        signe);
    }
    let pont = "", ailes = "";
    if (!n) {
      pont = trait("M42 163L142 33L280 158", "none", encre, 2) + mat(142, 15, 1.32) +
        trait("M134 45Q100 88 38 151L133 155Z", pli) +
        forme("M129 62Q97 107 52 144L114 139Z", toile) +
        trait("M149 29Q244 63 282 166Q201 143 149 161Z", pli) +
        forme("M151 32Q234 63 263 143Q222 128 166 142Q173 74 151 32Z", toile) +
        place(200, 104, 1.19, embleme) +
        trait("M55 178L72 154H114L130 178Z", toile) + forme("M73 168L79 160H106L112 168Z", encre);
    } else {
      const mats = [
        [], [[111, 14, 1.02], [212, 44, .75]],
        [[65, 64, .62], [147, 12, 1], [229, 54, .68]],
        [[101, 15, 1], [203, 54, .78]],
        [[73, 33, .71], [155, 10, .97], [231, 39, .69]],
        [[96, 16, 1], [212, 37, .82]]
      ][n];
      const premier = mats[0], dernier = mats[mats.length - 1];
      pont = trait(`M31 162L${premier[0]} ${premier[1]+13}L${dernier[0]} ${dernier[1]+11}L309 150L243 181`, "none", encre, 2) +
        trait("M247 180L309 150", "none", encre, 6) + trait("M247 179L309 149", "none", or, 2.5);
      if (!jonque) pont += trait(`M${dernier[0]+10} ${dernier[1]+28}Q272 119 302 148Q273 138 247 153Z`, toile, encre, 2);
      if (nef) {
        pont += mat(155, 56, .65) + rond(155, 65, 19, or) + rond(155, 65, 14, coque) +
          place(155, 65, 1.35, trait(etoile, lumiere, encre, 2));
        ailes = trait("M56 201Q14 198 11 180L32 182Q12 178 6 157L32 168Q9 153 6 126Q21 144 47 153Q62 159 77 179Z", toile) +
          forme("M13 142Q28 159 52 163L67 185Z M17 169L62 188L53 193Z", or);
      }
      mats.forEach(([x, y, s], i) => {
        const principal = i === (mats.length === 2 ? 0 : 1);
        const signe = principal ? embleme : place(0, 0, .7, forme(etoile, or));
        pont += mat(x, y, s);
        if (jonque) pont += eventail(x, y + 93*s, s*1.1, signe);
        else if (galion) pont += carre(x, y + 41*s, .61*s, "") + carre(x, y + 85*s, .81*s, "") +
          carre(x, y + 139*s, .95*s, signe);
        else pont += carre(x, y + 52*s, .86*s, "") + carre(x, y + 117*s, 1.16*s, signe);
      });
      if (galion || nef) {
        pont += trait("M29 166L22 118L63 121L75 174Z", coque) +
          trait("M19 118L32 106H56L68 122Z", drapeau) +
          trait("M36 129V140M46 130V141M56 131V142", "none", lumiere, 6) +
          trait("M26 148L69 151", "none", or, 4);
      }
    }
    const coqueBois = galion ? "M22 154Q162 194 292 160L247 225Q198 242 56 220Z" :
      "M22 162Q136 190 292 157Q271 210 230 222Q134 236 55 215Q26 196 22 162Z";
    const hublots = Array.from({length: n ? 6 : 3}, (_, i) => {
      const x = n ? 59 + 34*i : 140 + 34*i, y = 193 - Math.pow((x-149)/40, 2);
      const cercle = rond(0, 0, 9, encre) + rond(0, 0, 7, or) + rond(0, 0, 4.5, encre) + rond(-1, -2, 1.5, "#a2edfa");
      return place(x, y, n ? .92 : 1.2, cercle) + (galion ? place(x + 9, y + 19, .73, cercle) : "");
    }).join("");
    return pont + trait(coqueBois, flanc, encre, 5) +
      forme("M25 168Q117 209 274 176Q179 225 48 199Z", "#fff2") +
      forme("M45 201Q131 225 264 202L231 218Q125 233 57 212Z", "#081e5259") +
      trait("M23 162Q140 193 294 157", "none", encre, 11) +
      trait("M23 161Q140 192 294 156", "none", or, 6) +
      trait("M22 159Q133 188 249 162", "none", lumiere, 2) +
      trait("M59 213Q151 231 233 217", "none", or, 3) + hublots + ailes +
      (n ? place(254, 179, .76, trait(etoile, lumiere, or, 4)) : "") +
      forme("M30 212Q55 216 85 228Q123 233 177 230Q252 221 261 209L256 217Q278 203 295 208L280 214Q306 211 316 225Q298 219 265 227Q192 248 50 231Q77 230 40 220L60 222Z", "#e7ffff") +
      forme("M92 235Q211 242 286 221L258 232L274 231Q209 247 92 235Z", "#55dcf2") +
      rond(302, 203, 4, "#fff") + rond(287, 198, 2, "#fff");
  }

  function horizon(theme, [,,,, ciel, lagon, large]) {
    const nuit = theme === "halloween" || theme === "noel";
    const nuage = nuit ? "#9aa7de" : "#fffceb";
    return forme("M0 0H520V240H0Z", ciel) +
      (nuit ? rond(405, 53, 27, "#fff6ae") + rond(394, 42, 24, ciel) +
        [[31,42],[58,112],[128,39],[462,77],[437,22],[351,26]].map(([x,y]) =>
          place(x, y, .35, forme(etoile, "#fff"))).join("") : "") +
      forme("M0 102Q22 91 33 104C40 62 91 75 84 108Q106 95 117 117L171 123H0ZM520 84Q482 64 476 104Q449 90 445 110L383 117L520 119Z", nuage) +
      forme("M0 158Q35 139 71 158Q98 139 136 166H385L419 146L443 160L484 138L520 162V189H0Z", "#174c803e") +
      forme("M0 168H520V240H0Z", lagon) +
      forme("M0 196L75 195L61 190L185 188L146 199L393 206L360 198L467 189L429 187L520 181V240H0Z", large) +
      forme("M0 172L153 171L94 175H0ZM33 184L45 180L98 183ZM404 173L520 172V176ZM0 211L57 206L83 210L101 205L124 208L96 210L71 216L39 212ZM412 211L477 206L493 210L520 204V209L494 214L465 211Z", "#efffff") +
      forme("M22 228L119 224L91 230H31ZM357 222L420 217L447 222L408 220L370 225Z", lagon);
  }

  function svg(w, h, dessin, etire = false) {
    const xml = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${etire ? "none" : "xMidYMid meet"}" stroke-linecap="round" stroke-linejoin="round">${dessin}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(xml)}")`;
  }
  // L'URL source continue à identifier la bonne silhouette après un changement
  // de niveau ou de saison. Le navigateur n'affiche que les dessins demandés.
  const style = document.createElement("style");
  document.head.append(style);
  const regle = (cible, valeur) => style.sheet.insertRule(`html[data-version=v3] ${cible}{${valeur}}`);
  const galeries = ":is(.theme-apercu,.flotte-demo-mer,.ile-navire-scene,.ile-bapteme-vignette,.ile-noms-vote,.ile-celebration)";
  for (const [theme, palette] of Object.entries(couleurs)) {
    const tons = palette.split(" ").map(c => "#" + c);
    const option = `.theme-option[data-theme-option="${theme}"]`;
    const bouton = `[data-go="flotte-theme-${theme}"]`;
    regle(`:is(${option},.flotte-demo:has(${bouton}[aria-pressed=true]))`,
      `--v3-horizon:${svg(520, 240, horizon(theme, tons), true)}`);
    regle(`:is(${option},${bouton})`,
      `--v3-insigne:${svg(50, 50, place(25, 25, 1, insignes[theme]))}`);
    Navires.liste.forEach((_, niveau) => {
      const source = Navires.apercu(niveau, theme);
      regle(`${galeries}>img[src="${source}"]`, `content:${svg(320, 240, voilier(niveau, theme, tons))}`);
    });
  }
})();
