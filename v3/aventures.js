/* Le jeu garde ses itinéraires et ses gestionnaires. La vue ne lit que les
   repères déjà présents dans le SVG et les souvenirs visibles du carnet. */
(() => {
  if (!window.VersionJeu?.active) return;

  function bouton(nom, action) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = nom;
    b.addEventListener("click", action);
    return b;
  }

  // Dessins locaux. Les mêmes reflets ambrés, la même rose des vents et les
  // mêmes voiles se retrouvent sur le planisphère, le carnet et l'île.
  const rose = `
    <circle r="13" fill="#073959" stroke="#ffe59a" stroke-width=".58"/>
    <circle r="11.35" fill="#12577d" stroke="#98eff5" stroke-dasharray=".25 1.235"/>
    <path d="M-11-11 0-5 11-11 5 0 11 11 0 5-11 11-5 0Z" fill="#e69a27" stroke="#8b4e17" stroke-width=".4"/>
    <path d="M-11-11 0-5 0 0ZM11-11 5 0 0 0ZM11 11 0 5 0 0ZM-11 11-5 0 0 0Z" fill="#ffef80"/>
    <path d="M0-17 3.2-3.2 16 0 3.2 3.2 0 16-3.2 3.2-16 0-3.2-3.2Z" fill="#fff6c1" stroke="#013d60" stroke-width=".65"/>
    <path d="M0 0V-17L3.2-3.2ZM0 0H16L3.2 3.2ZM0 0V16L-3.2 3.2ZM0 0H-16L-3.2-3.2Z" fill="#f3a322"/>
    <path d="M0-17 3.2-3.2 0 0-3.2-3.2Z" fill="#ff5940"/><path d="M0-17 3.2-3.2 0 0Z" fill="#bb392b"/>
    <circle r="3" fill="#05a8ac" stroke="#fff4af" stroke-width="1"/><circle cx="-1" cy="-1" r=".75" fill="white"/>`;
  const deuxMats = () => VersionJeu.v4 ? '<image href="'+Navires.apercu()+'" x="-7" y="-10" width="14" height="11"/>' : `
    <g transform="scale(.095)" stroke-linejoin="round" stroke-linecap="round" stroke="#193956" stroke-width="3">
      <path d="M-73 7Q-19 4-2-2Q21 3 48-5Q25 12 4 11Q-14 3-56 12L-33 6Z" fill="#d2fffe" stroke="none"/>
      <path d="M-28-63V-12M7-76V-11" fill="none" stroke="#6b3b20" stroke-width="5"/>
      <path d="M7-79Q-7-84-25-79L-17-76-24-71Q-7-75 7-68ZM-28-65Q-41-68-55-64L-49-61-54-57-28-55Z" fill="#ff4c34" stroke="#903a1e" stroke-width="2.2"/>
      <path fill="#fff4c9" d="M-48-53H-19Q-7-38-11-24Q-24-30-45-24Q-39-36-48-53Z"/>
      <path fill="#f6c36b" stroke="none" d="M-40-50-23-51-14-29-24-29Z"/>
      <path d="M-17-65H24Q41-46 31-23Q13-30-18-20Q-5-42-17-65Z" fill="#fffced"/>
      <path d="M28-59 55-22 35-25Q40-39 28-59Z" fill="#ff4b32" stroke-width="2.5"/>
      <path d="M-8-26Q15-36 32-37L29-26Q15-31-8-26Z" fill="#ffda91" stroke="none"/>
      <path d="M9-59 13-47 26-44 13-41 9-30 6-41-6-44 6-47Z" fill="#008f88" stroke="#d7871b" stroke-width="1.25"/>
      <path d="M-48-20Q-2-5 51-19L60-23 42-3Q37 4 17 4H-27Q-42 2-48-20Z" fill="#a24e16"/>
      <path d="M-46-18Q0-3 52-18L44-9Q8 2-40-7Z" fill="#009891" stroke="#ffd04a" stroke-width="3"/>
      <path d="M-53 4Q-37 0-22 5T13 5Q40 5 49-3" stroke="#fff" stroke-width="4" fill="none"/>
    </g>`;
  const cleIle = `<g transform="rotate(-42 20 20)" stroke-linejoin="round">
    <path d="M17 7H23V28H29V34H23V40H34V47H23V51H17Z" transform="translate(0 1) scale(1 .74)"
      fill="#f6af28" stroke="#90521a" stroke-width="2.6"/>
    <path d="M19 11V37M23 32H31M23 23H27" stroke="#fff090" stroke-width="2.2"/>
    <circle cx="20" cy="10" r="9" fill="#f8a323" stroke="#82491b" stroke-width="1.8"/>
    <path d="M12 12Q11 3 20 2Q26 2 28 8L21 6Z" fill="#fff099"/>
    <path d="M20 3.8 26 9 23 14H17L14 9Z" fill="#058da2" stroke="#ffe767" stroke-width="1.3"/>
    <path d="M20 5 24 9H16Z" fill="#8effec"/>
  </g>`;
  const palmier = `
    <path d="M92 93Q107 78 102 53L108 54Q116 76 101 93" fill="#144771"/>
    <path fill="#144771" d="M105 54Q86 26 72 56Q81 47 89 50L84 54Q103 49 105 59Q82 52 85 77Q91 67 96 66L94 71L106 58Q119 64 122 73Q128 59 113 55Q127 52 137 59Q132 38 111 49Q114 36 129 33Q108 25 105 44Q94 29 86 31Q102 41 105 54Z"/>
    <path fill="#1e6e82" d="M72 56Q86 27 105 54Q87 40 72 56M109 51Q128 37 137 59Q127 45 109 51"/>
  `;
  const phare = `
    <path d="M92 93L100 49H117L124 92Z" fill="#fffae3" stroke="#154765" stroke-width="2"/>
    <path fill="#f36435" d="M99 56H117L119 66H97ZM95 77H121L122 86H94Z"/>
    <path fill="#054369" d="M108 50V93H124L117 50Z" opacity=".29"/>
    <path fill="#113d66" d="M95 50L93 45H98V35H94L106 25V19H111V25L123 35H119V45H124L121 50ZM105 55H109V61H105ZM105 71H109V77H105Z"/>
    <path fill="#fff689" d="M101 36H108V45H101ZM110 36H116V45H110Z"/>
    <path fill="#ef6141" d="M99 33L109 26 116 33Z"/>
    <path fill="#fffde8" d="M14 30Q24 29 28 34Q33 22 44 24Q35 25 29 39Q22 32 14 30M44 21Q50 19 53 24Q57 17 64 18Q57 21 54 28Z"/>
  `;
  const neige = `
    <path fill="#417f9d" d="M0 74L22 44 31 52 41 45 63 78ZM82 78L115 25 127 48 137 44 150 78Z"/>
    <path fill="#e1fffc" d="M12 58L22 44 31 52 41 45 52 60 41 55 38 62 32 57 21 53ZM101 47L115 25 127 48 116 42 110 50 110 41Z"/>
    <path fill="#103860" d="M96 91L104 77 99 78 106 64 101 66 111 47 120 68 115 66 122 81 118 79 125 93ZM111 85L128 60 137 75 131 73 142 91Z"/>
    <path fill="#e1fffc" d="M101 66L111 47 117 62 111 58 110 65 108 62ZM99 78L108 65 106 73 112 71Z"/>
  `;
  const horizon = motif => `<svg aria-hidden="true" viewBox="0 0 140 118" preserveAspectRatio="xMidYMax slice">
    <path d="M0 0H140V118H0Z" fill="#50b9dc"/>
    <path d="M0 28Q33 41 70 20T140 11V90H0Z" fill="#76d4e4"/>
    <circle cx="87" cy="68" r="30" fill="#fff3b7"/>
    <path d="M-5 72Q7 49 21 55Q26 36 37 47Q47 67 63 68L69 81H0Z" fill="#3ba5b3"/>
    <path d="M0 82Q17 65 21 55Q17 66 29 72L35 81" fill="#247fa7"/>
    <path d="M0 78H140V120H0Z" fill="#126caa"/>
    <path d="M0 80H140V85L104 83 92 87 76 85 72 90 60 88 71 83 34 85Z" fill="#30c3d6"/>
    <path d="M0 106Q11 97 20 101T39 99Q46 95 50 99Q54 103 44 102Q52 106 54 100Q55 95 42 95Q30 100 19 98T0 106M94 111L116 108 127 111 138 107 132 112Z" fill="#adfffc"/>
    ${motif}
    <path d="M66 100L83 94 110 93 118 90 142 91V97Z" fill="#ffdd79"/>
    <path d="M79 94Q88 83 98 88Q107 83 110 88Q120 76 128 81Q138 67 144 77V94Z" fill="#143d67"/>
    <path d="M125 83Q132 69 143 73V78ZM80 28L82 21 84 28 91 30 84 32 82 39 80 32 73 30ZM24 19H31L33 13 34 19H40L35 21 33 27 31 21Z" fill="#fffece"/>
  </svg>`;
  const paysages = [`<g transform="translate(9 -2)">${palmier}</g>`,phare,neige].map(horizon);

  // Les trois objets des fouilles ordinaires. Dans l'édition de Noël,
  // l'image des trouvailles est déjà choisie par le scénario.
  const objets = {
    "◈": `<g transform="rotate(19 48 54)">
      <circle cx="48" cy="12" r="8" fill="none" stroke="#613316" stroke-width="6"/>
      <circle cx="48" cy="12" r="8" fill="none" stroke="#ffbf3e" stroke-width="3"/>
      <circle cx="48" cy="55" r="36" fill="#bd5c21" stroke="#442b24" stroke-width="3"/>
      <circle cx="48" cy="52" r="36" fill="#ffbb34" stroke="#753318" stroke-width="2"/>
      <path fill="#fff78b" d="M14 52Q15 16 52 18L47 33 32 40 22 60Z"/>
      <g transform="translate(48 52) scale(2.12)">${rose}</g>
    </g>`,
    "✦": `<g stroke-linejoin="round">
      <path d="M9 67L14 47 28 39 36 42 47 19 67 11 76 35 67 53 79 44 88 64 75 80 46 86 23 80Z" stroke="#723523" stroke-width="4" fill="#d26920"/>
      <path d="M11 66L15 48 28 41 40 46 49 75 27 68ZM38 43L48 20 65 13 61 39 49 75ZM54 75L68 56 79 46 76 65Z" fill="#ffbc1f"/>
      <path d="M15 48L28 41 38 46 24 53 37 69 28 65ZM38 43L48 20 66 13 54 33ZM49 74L62 40 74 35 65 55ZM56 77L75 66 84 65 74 73Z" fill="#ffe44f"/>
      <path d="M39 44L54 33 61 39 55 51 46 56ZM16 49L28 41 33 44Z" fill="#fffdb1"/>
      <path d="M23 7L26 19 39 23 26 26 23 39 20 26 8 23 20 19ZM81 20L83 27 91 29 83 31 81 38 79 31 72 29 79 27Z" fill="#fffbea" stroke="#ffb519" stroke-width="2"/>
    </g>`,
    "⚓": `<g stroke="#452937" stroke-width="3" stroke-linejoin="round">
      <path d="M12 66Q16 57 30 55Q43 48 35 22L74 17Q67 39 76 57L79 74 63 79 56 77Q35 90 12 82L9 75Z" fill="#733334"/>
      <path d="M13 68Q17 59 32 56Q42 51 39 29L67 25 49 47 60 43 47 57 59 59 38 73 11 75Z" fill="#bb5630" stroke="none"/>
      <path d="M33 59Q16 58 15 71L22 68Q22 63 33 59Z" fill="#ffaf51" stroke="none"/>
      <path d="M10 73Q25 79 45 71L77 62 79 74 61 80 59 75Q42 89 13 83L9 80Z" fill="#24394d"/>
      <path d="M28 17L76 9 73 33 57 34 49 31 45 36 33 38Z" fill="#a44a2b"/>
      <path d="M32 20L74 13 71 20 35 30Z" fill="#f99341" stroke="none"/>
      <path d="M36 49L67 53 68 60 34 56Z" fill="#252a3b"/>
      <path d="M45 47L59 49 57 61 44 59ZM49 52L53 53 52 56 48 55Z" fill-rule="evenodd" fill="#ffcc40" stroke-width="1.5"/>
    </g>`
  };
  const traitPostal = `<svg class="av-oblitere" viewBox="0 0 116 62" aria-hidden="true"
    fill="none" stroke="#08547e" stroke-width="2.1" stroke-linecap="round">
    <circle cx="31" cy="31" r="28"/><circle cx="31" cy="31" r="22" stroke-dasharray="2 3"/>
    <circle cx="31" cy="20" r="3.3"/><path d="M31 24V45M23 27H39M15 34Q19 43 31 45Q45 41 47 34M21 36 15 34V40M41 36 47 34V40"/>
    <path d="M64 21C79 33 92 12 111 21M64 29C79 41 92 20 111 29M64 37C79 49 92 28 111 37M64 45C79 57 92 36 111 45"/>
  </svg>`;

  // Le dessin du bateau est centré sur sa ligne de flottaison. On conserve
  // le groupe qui reçoit les déplacements et les changements de vue du jeu.
  let serie = 0;
  function illustrerCarte(svg) {
    if (svg.classList.contains("av-marine")) return;
    const terre = svg.querySelector(".terre,.noel-voyage-terres,.noel-repere>svg>path:first-child");
    if (!terre) return;
    svg.classList.add("av-marine");
    const cle = "av-mer-" + (++serie);
    const bateau = svg.querySelector("#geo-bateau,.noel-voyage-navire,.av-navire");
    const monde = !!svg.closest(".av-atlas");
    const relief = monde || svg.closest(".noel-voyage-atlas,.noel-repere");
    // Le tracé vectoriel de chaque terre est repris tel quel, y compris
    // autour du changement de date, pour découper les aplats de couleur.
    const defs = document.createElementNS(svg.namespaceURI, "defs");
    const forme = terre.cloneNode(false);
    forme.removeAttribute("class");
    forme.removeAttribute("fill");
    forme.removeAttribute("stroke");
    forme.removeAttribute("stroke-width");
    forme.id = cle;
    if (!relief) forme.setAttribute("vector-effect","non-scaling-stroke");
    defs.append(forme);
    svg.prepend(defs);
    defs.insertAdjacentHTML("beforeend", `
      <g id="${cle}-bateau">${deuxMats()}</g>
      <clipPath id="${cle}-cote"><use href="#${cle}"/></clipPath>
      <linearGradient id="${cle}-sol" x1="0" x2=".28" y1="0" y2="1">
        <stop stop-color="#f8eabd"/><stop offset=".44" stop-color="#ffe4a0"/><stop offset="1" stop-color="#ffbe59"/>
      </linearGradient>
      <g id="${cle}-mont">
        <path d="M0 0 5-6 10 0Z" fill="#cf8c40"/><path d="M0 0 5-6 4-2 6 0Z" fill="#ffa54e"/>
        <path d="M2.6-3 5-6 7.5-3 5-4 4-2.8Z" fill="#fffbe0"/>
      </g>`);
    terre.style.fill = "url(#"+cle+"-sol)";
    terre.insertAdjacentHTML("beforebegin", `
      <g aria-hidden="true" fill="none" stroke-linejoin="round" class="av-littoral">
        <use href="#${cle}" stroke="#51e5e6" stroke-width="4" opacity=".32"/>
        <use href="#${cle}" stroke="#a9fff1" stroke-width="1.75" opacity=".92"/>
      </g>`);
    if (relief) terre.insertAdjacentHTML("afterend", `
      <g class="av-relief" aria-hidden="true" clip-path="url(#${cle}-cote)">
        <path fill="#9dcd64" d="M12 9 83 11 125 20Q114 34 97 33L89 40Q81 47 70 45L61 49 53 53 41 36 10 24Z
          M91 87Q124 78 139 94L124 103Q114 107 112 121L104 107Z
          M158 29 188 15 213 27 204 36Q193 29 184 38L170 36 148 45Z
          M214 11 303 0 338 19Q304 23 287 44L261 39Q243 27 226 38L213 32Z
          M248 47 282 44 291 54 277 72 273 87Q267 62 253 59Z
          M178 74Q196 84 199 78L204 91Q195 94 192 104L177 96Z M300 101 319 110 321 122 313 114Z"/>
        <path fill="#58ad73" d="M52 27Q59 34 66 27Q77 39 90 35Q79 43 68 39L58 42Z M113 87Q129 90 122 96L111 102 103 94Z
          M160 30 180 19 194 24Q180 22 177 35Z M207 18 287 3 306 23Q286 14 279 20L263 16Q243 27 232 19Z M174 91Q185 90 191 84L197 92 184 97Z"/>
        <path fill="#fff5da" d="M0 0H360V8L326 6 292 11 256 6 220 9 188 5 121 22 107 18 61 8 20 12 0 8Z"/>
        <path fill="#eca752" opacity=".72" d="M148 58Q157 50 168 57T186 58L203 65Q180 73 171 64T143 65Z M263 112 296 108 308 111Q302 109 293 117Z"/>
        ${[[42,38],[47,41],[50,46],[93,103],[95,109],[97,116],[188,39],[244,55],[251,54],[259,53]].map(([x,y]) =>
          '<use href="#'+cle+'-mont" x="'+x+'" y="'+y+'"/>').join("")}
        <use href="#${cle}" fill="none" stroke="#ffdf92" stroke-linejoin="round" stroke-width="2.25"/>
        <use href="#${cle}" fill="none" stroke="#fff8d8" stroke-linejoin="round" stroke-width=".86"/>
      </g>`);
    if (monde) terre.insertAdjacentHTML("beforebegin", `
      <g class="av-rose" aria-hidden="true" transform="translate(22 119) scale(.8)">
        ${rose}<text y="-19" text-anchor="middle">N</text>
      </g>`);
    if (bateau) {
      bateau.classList.add("av-navire");
      bateau.innerHTML = '<use href="#'+cle+'-bateau"/>';
    }
  }

  // Vue depuis la mer, au même format 8:5 que la carte des votes.
  // Les lieux, la rivière et les deux gardiens répondent aux trois indices.
  // L'image est isolée du DOM pour que ses motifs restent locaux à la carte.
  let ileDessinee;
  function carteFouilles() {
    if (ileDessinee) return ileDessinee;
    const bosquets = [[114,145],[98,185],[278,107],[314,122],[353,129],[305,168],[324,204],[333,260],
      [291,283],[316,329],[457,308],[463,350],[453,118],[485,151],[487,225],[480,267],[513,303],
      [530,350],[590,378],[707,138],[710,179],[748,214],[734,280],[703,326],[681,349]];
    const palmes = [[86,176,-.79],[268,129,.68],[325,218,-.74],[298,351,1.08],[340,330,.68],
      [463,181,.83],[461,348,-1.03],[711,182,.76],[728,294,.9],[688,368,-.85]];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="none"
        stroke-linejoin="round" stroke-linecap="round">
      <defs>
        <pattern id="mer" width="175" height="68" patternUnits="userSpaceOnUse">
          <path fill="#076abc" d="M0 0H175V68H0Z"/>
          <path d="M2 32Q32 29 44 20L65 23 85 17Q76 26 47 28ZM135 8L158 4 144 11ZM82 57Q108 40 127 49T170 45Q160 58 124 55Z" fill="#148fcb"/>
          <path d="M3 42L24 36 42 39 61 34Q48 42 29 40ZM115 25L140 19 132 25Z" fill="#28c5ea"/>
          <path d="M34 14L47 10 54 12ZM83 51L104 44 112 46ZM69 34L75 31 80 33Z" fill="#cefdf8"/>
        </pattern>
        <path id="cote" d="M75 132Q6 203 71 221L108 224 87 252Q120 261 185 238Q228 228 253 253L206 284 205 315
          157 336Q166 365 233 370Q270 387 341 378L388 366Q457 403 504 389Q526 418 613 422L655 407Q693 429 730 374
          L715 351Q756 353 766 304L749 290Q794 234 744 202L742 159Q696 130 694 115Q638 67 574 101
          L499 85Q456 55 394 64L344 51Q288 39 260 65Q190 54 166 75Q121 69 75 132Z"/>
        <g id="feuilles">
          <path fill="#106451" d="M-39 6Q-47-17-24-17Q-14-35 3-27Q22-34 25-16Q48-16 39 6L23 14 16 11 5 18-21 13-27 17Z"/>
          <path fill="#48a941" d="M-40 1Q-44-13-24-17Q-14-35 3-27Q24-33 25-16Q39-16 39-2L25-7 12 3 2-1-12 8-24-1Z"/>
          <path fill="#a8d93f" d="M-39-5Q-39-15-23-17Q-12-34 3-27Q21-33 25-16L13-19 6-14 3-19Q-20-20-20-9L-26-12Z"/>
        </g>
        <g id="palme">
          <path d="M-8 0Q-1-25-14-62L-7-65Q9-35 6-2Z" fill="#9d5130" stroke="#154646" stroke-width="3"/>
          <path d="M-3-7L4-12M-4-22L2-26M-6-38L-1-42M-10-52L-5-55" stroke="#ffc553" stroke-width="3"/>
          <path d="M-11-62Q-27-77-52-54Q-45-83-19-74Q-38-87-59-76Q-35-100-14-81Q-22-99-34-102Q-10-104-8-80
            Q6-108 28-92Q9-90 2-76Q32-89 39-62Q30-70 17-70L21-65Q6-72-6-67Q21-66 18-42L7-52 8-48-9-64Q-19-54-28-39Q-31-59-11-62Z"
            fill="#158253" stroke="#105547" stroke-width="2"/>
          <path d="M-52-54Q-41-83-17-73Q-41-74-52-54M-55-80Q-29-99-13-74Q-32-89-55-80M-7-76Q6-107 28-92Q8-97-7-76M-8-67Q28-91 39-62Q26-78-8-67" fill="#b9dd45"/>
          <circle cx="-14" cy="-64" r="5" fill="#e9732c"/><circle cx="-6" cy="-61" r="4" fill="#ffb331"/>
        </g>
        <g id="ecume" fill="#eeffed">
          <path d="M0 5Q15 1 36 9T79 4C100-12 115 10 98 11Q109 8 103 3Q98-2 86 8Q62 26 34 14Q13 4 0 5ZM104 19L118 15 133 18Z"/>
        </g>
        <g id="oiseau" stroke="#424153" stroke-width="3">
          <path d="M-19 11L-13-23-2-2Q-8-34 10-32L24-22 8-18Q22-8 12 13L16 25H-17L-8 14Z" fill="#8f9190"/>
          <path d="M-13-18L-6 10-15 6ZM1-18Q1-37 14-27L21-22 9-21 4-16ZM5-14L14-9 12 0ZM-14 17H10L14 22H-15Z" fill="#fff5c3" stroke="none"/>
          <path d="M-9-7L5 12 0 5-2 11M-21 26H20V36H-21Z" fill="#c6bc8e"/>
          <circle cx="7" cy="-26" r="2" fill="#394554" stroke="none"/>
        </g>
        <g id="recif">
          <path fill="#0cd1d8" d="M-46 6Q-8-12 48 7L26 19-28 17Z"/>
          <path fill="#344763" d="M-32 10L-16-26-2-37 13-27 31 10Z"/>
          <path fill="#827466" d="M-32 10L-16-26-2-37 0-19-17 8Z"/>
          <path fill="#f3bd76" d="M-26-5L-16-26-2-37 4-30-10-24Z"/>
          <path fill="#fffbe1" d="M-42 9L-19 6-11 13 40 8 23 15-10 15Z"/>
        </g>
      </defs>
      <rect width="800" height="500" fill="url(#mer)"/>
      <use href="#cote" fill="#0db2c9" stroke="#0db2c9" stroke-width="85"/>
      <use href="#cote" fill="#39e5d4" stroke="#39e5d4" stroke-width="49"/>
      <use href="#cote" fill="#ffda74" stroke="#fff9cc" stroke-width="15"/>
      <use href="#cote" fill="none" stroke="#55e4d7" stroke-width="5" stroke-dasharray="16 14 37 40"/>
      <path d="M62 192L117 100 312 61 413 85 552 110 710 141 766 238 710 321 667 384
        602 396 505 367 428 365 364 331Q321 357 288 330L283 245 244 206 112 210Z" fill="#92ce3f"/>
      <path d="M60 196L108 96 252 90 283 154 357 87 355 227 313 281 246 204 91 215Z
        M404 88L538 106 452 135 478 200 440 250 470 332 394 301ZM648 144L716 152 749 257 709 299 685 367 640 325Z" fill="#46a447"/>
      <!-- La rivière descend depuis la cascade et sépare les deux rives. -->
      <path d="M274 114L297 48 341 29 375 57 403 46 434 57 460 53 481 112Z" fill="#327562"/>
      <path d="M284 86L297 48 341 29 375 57 403 46 434 57 460 53 478 92 428 74 395 88 340 51Z" fill="#88c446"/>
      <path d="M370 97Q328 135 406 162Q453 181 388 210Q348 232 371 267Q416 330 345 394L306 418
        Q337 412 364 417T434 410Q394 406 421 354Q456 300 406 249Q392 235 435 212Q493 179 437 147Q388 123 423 102Z" fill="#0798c2"/>
      <path d="M370 97Q328 135 406 162Q453 181 388 210Q348 232 371 267Q416 330 345 394L306 418
        Q336 409 377 407Q453 317 395 257Q373 235 415 213Q486 178 423 150Q372 129 409 101Z" fill="#32d5dd"/>
      <path d="M374 57Q390 62 411 56L421 106 355 106Z" fill="#32d5dd"/>
      <path d="M374 57Q386 61 408 58L388 62 384 96 378 78 369 108ZM405 60L411 56 421 106 413 100Z
        M350 110Q355 97 366 100Q382 86 395 101Q410 97 423 109L380 105 369 110Z
        M382 138Q440 169 439 173Q388 151 382 138M402 211Q386 225 387 236L381 230ZM372 260Q406 302 387 328Q398 300 372 260M391 369L352 410 382 388Z" fill="#edfff3"/>
      <!-- La grotte -->
      <path d="M64 158L89 86 126 36 193 18 257 48 289 128 257 157 193 141 107 181Z" fill="#55566a" stroke="#364850" stroke-width="4"/>
      <path d="M64 158L89 86 126 36 193 18 257 48 273 87 233 58 206 65 145 59 96 117 113 108 87 161Z" fill="#bf875c"/>
      <path d="M84 136L119 55 164 35 154 58 119 80ZM198 39L237 47 260 74 226 55Z" fill="#ffd281"/>
      <path d="M119 137Q151 43 203 62Q244 64 256 128Z" fill="#132f4c" stroke="#795857" stroke-width="6"/>
      <path d="M164 77L177 92 182 69 196 83 200 65 214 66 229 84 247 83 216 55 177 57Z" fill="#635362"/>
      <use href="#feuilles" transform="translate(155 53) scale(1.3 .91)"/><use href="#feuilles" transform="translate(222 50)"/>
      <path d="M128 46Q141 105 151 68T161 67Q165 94 174 49M220 53Q237 86 241 55" stroke="#266c31" stroke-width="5" fill="none"/>
      <!-- Le volcan -->
      <path d="M558 34Q552 22 566 15Q575 2 611 11Q636 18 661 6Q649 22 620 19Q653 29 680 17Q662 41 602 24L596 36Z" fill="#ffedde"/>
      <path d="M442 132Q523 97 548 32Q575 19 611 31Q641 89 710 126L660 148 567 152Z" fill="#54516a" stroke="#303e55" stroke-width="4"/>
      <path d="M453 130Q525 89 548 32L576 37 524 101 548 92 507 131ZM609 38L625 85 666 122 630 109Z" fill="#a45b48"/>
      <path d="M526 69L548 31Q573 19 612 31L643 79 611 58 599 66 588 48 565 51 547 84 550 56Z" fill="#f44522"/>
      <path d="M538 55L550 31 576 26 611 32 628 62 607 39 599 50 581 35 561 38Z" fill="#ffad18"/>
      <ellipse cx="581" cy="33" rx="26" ry="5" fill="#fff790"/>
      <!-- Les sentiers sur les deux rives. -->
      <path d="M195 174Q232 162 290 207L303 245 267 262M531 135Q586 151 526 189L504 211 542 233M616 259L617 346 654 381"
            fill="none" stroke="#ffda72" stroke-width="13"/>
      ${bosquets.map(([x,y])=>`<use href="#feuilles" x="${x}" y="${y}"/>`).join("")}
      ${palmes.map(([x,y,s])=>`<use href="#palme" transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})"/>`).join("")}
      <!-- Le temple aux deux gardiens -->
      <g stroke="#52444b" stroke-width="3">
        <path d="M541 254V201H555V188H574V167H591V143H635V166H651V185H665V201H678V254Z" fill="#c6894d"/>
        <path d="M540 248V236H556V189H600V162H628V191H667V241H677V253Z" fill="#f4be5c"/>
        <path d="M585 251V201H640V251Z" fill="#96492e"/><path d="M599 250V212H627V250Z" fill="#192d42"/>
        <path d="M548 195V184H680V195ZM584 172V160H641V172ZM578 244H647L658 268H563Z" fill="#ffda76"/>
        <path d="M574 253H651M568 262H653M550 213H566M657 213H674M605 180H622" fill="none"/>
        <path d="M611 140L623 151 611 161 602 151Z" fill="#18c0bc"/>
      </g>
      <use href="#oiseau" transform="translate(552 221)"/><use href="#oiseau" transform="translate(678 221) scale(-1 1)"/>
      <!-- La coque brisée et la voile déchirée de l'épave -->
      <g transform="rotate(-10 168 261)" stroke="#542f29" stroke-width="4">
        <path d="M167 267L144 167M72 257L138 242M203 255L237 216" stroke-width="7"/>
        <path d="M145 169L184 173 174 177 185 186 148 183Z" fill="#f04a2e" stroke-width="2"/>
        <path d="M134 201L196 193 203 209 194 207 182 226 177 216 160 243 154 222 130 232 139 214Z" fill="#fff1bc" stroke-width="3"/>
        <path d="M158 201L173 199 183 224 177 216 171 224Z" fill="#df5341" stroke="none"/>
        <path d="M104 239L142 249 156 273 160 254 183 267 205 245 230 246 250 261 237 298 130 296Z" fill="#9c4a26"/>
        <path d="M113 257L138 262M121 271L153 277M197 267L243 258M175 282L241 275" stroke="#ef9b41"/>
        <path d="M104 239L143 249M207 245H232" stroke="#f6bd65" stroke-width="7"/>
        <circle cx="211" cy="271" r="6" fill="#2f3845" stroke="#ffc463"/>
      </g>
      <use href="#recif" transform="translate(57 330) scale(.71)"/><use href="#recif" transform="translate(86 341) scale(.4)"/>
      <use href="#recif" transform="translate(517 439) scale(.92)"/><use href="#recif" transform="translate(555 451) scale(.55)"/>
      <use href="#recif" transform="translate(42 83) scale(.65)"/><use href="#recif" transform="translate(741 395) scale(.55)"/>
      <use href="#ecume" x="115" y="389"/><use href="#ecume" x="244" y="439"/><use href="#ecume" x="571" y="448"/>
      <use href="#ecume" transform="translate(109 291) scale(.76)"/><use href="#ecume" transform="translate(326 403) scale(.62)"/>
    </svg>`;
    ileDessinee = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return ileDessinee;
  }

  function illustrerIle(ile) {
    const roseIle = ile.querySelector(".ile-rose span");
    if (VersionJeu.v4) {
      const noel = ile.classList.contains("ile-noel");
      if (!noel) {
        const carte = ile.querySelector(".ile-carte-image");
        const paysage = ile.querySelector(".ile-intro-paysage>img");
        if (carte) carte.src = VersionJeu.image("ile-carte");
        if (paysage) paysage.src = VersionJeu.image("ile-intro");
      }
      if (roseIle) roseIle.innerHTML = LucideV4.compass;
      const embleme = ile.querySelector(".ile-embleme");
      if (embleme) embleme.innerHTML = noel ? LucideV4.snowflake : LucideV4["tree-palm"];
      const cachet = ile.querySelector(".ile-cachet");
      if (cachet) cachet.innerHTML = LucideV4.feather;
      for (const cle of ile.querySelectorAll(".ile-cles svg")) cle.outerHTML = LucideV4["key-round"];
      const objet = ile.querySelector(".ile-objet:not(.coffre):not(:has(img))");
      const icone = objet && {"◈":"compass","✦":"gem","⚓":"footprints"}[objet.textContent];
      if (icone) objet.innerHTML = LucideV4[icone];
      const grade = ile.querySelector(".ile-grade");
      if (grade) {
        grade.textContent = grade.textContent.replace(/^✦\s*|\s*✦$/g, "");
        grade.insertAdjacentHTML("afterbegin", LucideV4.award);
      }
      return;
    }
    if (roseIle) roseIle.innerHTML = '<svg aria-hidden="true" viewBox="-18 -18 36 36">'+rose+'</svg>';
    for (const svg of ile.querySelectorAll(".ile-cles svg")) svg.innerHTML = cleIle;
    const objet = ile.querySelector(".ile-objet:not(.coffre):not(:has(img))");
    const dessin = objet && objets[objet.textContent];
    if (dessin) objet.innerHTML = '<svg aria-hidden="true" class="av-trouvaille" viewBox="0 0 96 96">'+dessin+'</svg>';
    const carte = ile.querySelector(".ile-carte-image");
    if (carte && !ile.classList.contains("ile-noel")) carte.src = carteFouilles();
    const image = ile.querySelector(".ile-intro-paysage>img");
    if (image && !ile.classList.contains("ile-noel")) {
      image.src = "v3/illustrations/ile.webp";
      image.alt = "Une île mystérieuse aux eaux turquoise.";
    }
  }

  // Les ports proches (Marseille et Barcelone notamment) se chevaucheraient
  // sur le planisphère. Chercher une place libre dans les unités du SVG.
  function legendes(svg, navire) {
    if (!svg.isConnected) return;
    const reperes = [...svg.querySelectorAll("g[data-esc] circle")];
    const places = reperes.map(c => ({x:c.cx.baseVal.value, y:c.cy.baseVal.value, w:1.75, h:1.75}));
    const centre = navire.transform.baseVal.getItem(0).matrix;
    places.push({x:centre.e, y:centre.f-3, w:5.8, h:4.7});
    for (const [i,c] of reperes.entries()) {
      const nom = c.parentElement.querySelector("text");
      if (!nom) continue;
      const port = places[i], w = nom.getComputedTextLength()/2;
      if (!w) continue;
      let choix;
      for (const dy of [0,-4,4,-8,8,-12,12]) {
        for (const dx of [3+w,-3-w,0]) {
          const x = port.x+dx, y = port.y+dy;
          if (x-w < 1 || x+w > 359 || y < 2 || y > 141) continue;
          if (places.some(p => Math.abs(x-p.x)<w+p.w+.5 && Math.abs(y-p.y)<p.h+1.85)) continue;
          choix = {x,y,w,h:1.6};
          break;
        }
        if (choix) break;
      }
      if (!choix) continue;
      places.push(choix);
      nom.setAttribute("text-anchor", "middle");
      nom.setAttribute("x", choix.x);
      nom.setAttribute("y", choix.y+.9);
      if (Math.abs(port.y-choix.y)>=4) {
        const trait = document.createElementNS(svg.namespaceURI, "path");
        const cible = Math.max(choix.x-w,Math.min(choix.x+w,port.x));
        trait.setAttribute("d", "M"+port.x+" "+port.y+"L"+cible+" "+choix.y);
        trait.setAttribute("class", "av-trait");
        c.before(trait);
      }
    }
  }

  function atlas(svg) {
    const navire = svg.querySelector(":scope > g[transform]:not([data-esc])");
    if (!navire || svg.closest(".av-atlas")) return;
    const vue = document.createElement("div");
    vue.className = "av-atlas";
    const outils = document.createElement("div");
    outils.className = "av-vues";
    outils.setAttribute("role", "group");
    outils.setAttribute("aria-label", "Échelle de la carte");
    const ports = document.createElement("div");
    ports.className = "av-ports";
    ports.setAttribute("role", "group");
    ports.setAttribute("aria-label", "Cartes postales des escales visitées");
    svg.before(outils, vue, ports);
    const note = outils.previousElementSibling;
    if (note?.classList.contains("note")) outils.append(note);
    vue.append(svg);
    navire.classList.add("av-navire");
    illustrerCarte(svg);
    document.fonts.ready.then(() => legendes(svg, navire));

    // L'élément déplacé reste le SVG d'origine, avec ses événements et ses tracés.
    const monde = bouton("Monde", () => cadrer(false));
    const bateau = bouton("Zoom sur le bateau", () => cadrer(true));
    outils.append(monde, bateau);
    function cadrer(zoom) {
      monde.setAttribute("aria-pressed", String(!zoom));
      bateau.setAttribute("aria-pressed", String(zoom));
      vue.classList.toggle("av-zoom", zoom);
      if (zoom) {
        const cible = navire.getBoundingClientRect(), zone = vue.getBoundingClientRect();
        vue.scrollLeft += cible.left + cible.width / 2 - zone.left - zone.width / 2;
        vue.scrollTop += cible.top + cible.height / 2 - zone.top - zone.height / 2;
      } else {
        vue.scrollLeft = vue.scrollTop = 0;
      }
    }
    cadrer(false);

    for (const point of svg.querySelectorAll("g[data-esc]")) {
      if (!point.querySelector(".esc.ok")) continue;
      const nom = point.querySelector("text")?.textContent;
      if (!nom) continue;
      ports.append(bouton(nom, () => {
        point.dispatchEvent(new MouseEvent("click", {bubbles:true}));
      }));
    }
    ports.hidden = !ports.childElementCount || document.body.classList.contains("rituel-en-cours");
  }

  function activer(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    // La touche ne doit pas actionner aussi le premier bouton de la fiche
    // qui vient de s'ouvrir via le raccourci général du tableau.
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) event.currentTarget.click();
  }

  function carnet(corps) {
    // Les cases sont des figures dans le document d'origine. Leurs commandes
    // natives au pointeur restent les mêmes au clavier et au lecteur d'écran.
    for (const image of corps.querySelectorAll("figure.vignette.ok[data-esc]")) {
      image.setAttribute("role", "button");
      image.tabIndex = 0;
      image.addEventListener("keydown", activer);
    }
    for (const [i,vignette] of corps.querySelectorAll(".vignette .mystere:not(:has(svg))").entries()) {
      if(VersionJeu.v4)vignette.innerHTML=LucideV4["lock-keyhole"];
      else vignette.insertAdjacentHTML("afterbegin", paysages[i % paysages.length]);
    }
    for (const vignette of corps.querySelectorAll(".noel-voyage-mystere:not(:has(svg))")) {
      if(VersionJeu.v4)vignette.innerHTML=LucideV4.snowflake;
      else vignette.insertAdjacentHTML("afterbegin", paysages[2]);
    }
  }

  function atlasPolaire(contenu) {
    if (!VersionJeu.v4) contenu.querySelectorAll(".noel-voyage-atlas>svg,.noel-repere>svg").forEach(illustrerCarte);
  }

  function enrichir(noeud) {
    if (noeud.matches(".ile-tresor")) illustrerIle(noeud);
    if (noeud.matches(".noel-voyage-ecran,.noel-rituel")) atlasPolaire(noeud);
    if (noeud.matches(".postale-carte")) {
      const timbre = noeud.querySelector(".timbre-cadre");
      if (timbre) {
        // Les sujets alternent de bord d’une carte à l’autre. Oblitérer côté mer.
        const numero = /escale(\d+)\.(?:svg|webp)/.exec(timbre.querySelector(".photo")?.src || "");
        timbre.classList.toggle("cachet-droite", !!numero && Number(numero[1]) % 2 === 1);
        if (!timbre.querySelector(".tampon,.av-oblitere")) timbre.insertAdjacentHTML("beforeend",traitPostal);
      }
    }
    if (noeud.matches(".arrivee-geo")) {
      for (const svg of noeud.querySelectorAll("svg.monde")) illustrerCarte(svg);
      const nord = noeud.querySelector(".geo-nord");
      if (nord) nord.innerHTML = 'N<svg aria-hidden="true" viewBox="-18 -18 36 36">'+rose+'</svg>';
    }
    if (noeud.classList.contains("panneau")) {
      const monde = noeud.querySelector(".carte-monde > svg.monde");
      if (monde) atlas(monde);
      const polaire = noeud.querySelector("[data-noel-voyage-carte],[data-noel-contenu]");
      if (polaire) {
        const dessiner = () => atlasPolaire(polaire);
        dessiner();
        new MutationObserver(dessiner).observe(polaire, {childList:true});
      }
      const corps = noeud.querySelector("#c-corps");
      if (corps) {
        carnet(corps);
        new MutationObserver(() => carnet(corps)).observe(corps, {childList:true});
      }
    }
    if (noeud.matches(".carte-monde")) {
      const caseActive = noeud.querySelector(".case.a-tamponner");
      if (!caseActive) return;
      caseActive.setAttribute("role", "button");
      caseActive.tabIndex = 0;
      caseActive.addEventListener("keydown", activer);
      const tampon = new MutationObserver(() => {
        if (caseActive.classList.contains("a-tamponner")) return;
        caseActive.removeAttribute("role");
        caseActive.removeAttribute("tabindex");
        caseActive.removeEventListener("keydown", activer);
        tampon.disconnect();
      });
      tampon.observe(caseActive, {attributes:true, attributeFilter:["class"]});
    }
  }

  // Observer seulement les conteneurs des panneaux et de la scène, sans
  // parcourir les modifications fréquentes des jauges et du scanner.
  const vue = new MutationObserver(changements => {
    for (const changement of changements) {
      for (const noeud of changement.addedNodes) {
        if (noeud.nodeType === 1) enrichir(noeud);
      }
    }
  });
  for (const parent of [document.body, ...document.querySelectorAll("#app, #layer, #aa-ecran, #pv-ecran, #scr-tel")]) {
    vue.observe(parent, {childList:true});
  }
  document.querySelectorAll(".panneau, #layer > :is(.carte-monde,.postale-carte,.ile-tresor,.noel-voyage-ecran,.noel-rituel)").forEach(enrichir);
})();
