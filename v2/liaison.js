// Jumelage éphémère. Le secret du QR reste dans le fragment de l'adresse.
// L'écran décide seul de la progression, la télécommande lui envoie des actions.
window.Lien = (() => {
  "use strict";
    const te = new TextEncoder(), td = new TextDecoder();
  const hex = u => Array.from(u, b=>b.toString(16).padStart(2,"0")).join("");
  const rid = n => hex(crypto.getRandomValues(new Uint8Array(n||8)));
  const cat = (...a) => { let n=0; a.forEach(x=>n+=x.length); const o=new Uint8Array(n); let p=0; a.forEach(x=>{ o.set(x,p); p+=x.length; }); return o; };
  const b64 = u => { let s=""; for (let i=0;i<u.length;i+=0x8000) s += String.fromCharCode.apply(null, u.subarray(i,i+0x8000)); return btoa(s); };
  const deb64 = s => { const b=atob(s); const u=new Uint8Array(b.length); for (let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); return u; };
  const SUBTLE = !!(window.crypto && crypto.subtle); // absent si la page vient du téléphone en http : on chiffre alors en JavaScript
  async function cles(code){
    const mot = te.encode(code.replace("-","")), sel = te.encode("bateau-ecole-v2/liaison/v1");
    let bits;
    if (SUBTLE){ const base = await crypto.subtle.importKey("raw", mot, "PBKDF2", false, ["deriveBits"]);
      bits = new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2", salt:sel, iterations:120000, hash:"SHA-256"}, base, 384)); }
    else bits = await NostrLite.derive(mot, sel, 120000, 48);
    const tag = hex(bits.slice(32,48)), brute = bits.slice(0,32);
    return {tag, aad:te.encode("bateau-ecole-v2:"+tag), cle: SUBTLE ? await crypto.subtle.importKey("raw", brute, "AES-GCM", false, ["encrypt","decrypt"]) : brute};
  }
  async function chiffre(k, u){ const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = SUBTLE ? new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM", iv, additionalData:k.aad}, k.cle, u)) : NostrLite.aesGcm(k.cle, iv, k.aad).encrypt(u);
    return b64(cat(iv, c)); }
  async function dechiffre(k, s){ const u = deb64(s), iv = u.slice(0,12), c = u.slice(12);
    return SUBTLE ? new Uint8Array(await crypto.subtle.decrypt({name:"AES-GCM", iv, additionalData:k.aad}, k.cle, c)) : NostrLite.aesGcm(k.cle, iv, k.aad).decrypt(c); }
  async function gzip(u, compresse){
    const flux = new Blob([u]).stream().pipeThrough(compresse ? new CompressionStream("gzip") : new DecompressionStream("gzip"));
    return new Uint8Array(await new Response(flux).arrayBuffer());
  }

  /* ---------- relais ---------- */
  const KIND = 25555; // événements Nostr éphémères : relayés en direct, jamais stockés
  // relais testés le 27/09/2026 à un message par seconde sans refus (damus bannit à ce rythme, nos.lol était en panne)
  const RELAIS_DEFAUT = ["nostr:wss://relay.primal.net","nostr:wss://nostr.mom","nostr:wss://relay.snort.social","nostr:wss://relay.nostr.net",
    "mqtt:wss://test.mosquitto.org:8081/mqtt","mqtt:wss://broker.hivemq.com:8884/mqtt"];
  function transportNostr(url, k, recoit, change){
    let ws=null, pret=false, fini=false, attente=1500, minuteur=null, jetons=5, remplie=Date.now(), pompe=null, direct=false, tDirect=null;
    const sub = "be"+rid(6), sk = NostrLite.cleSecrete(), pk = NostrLite.clePublique(sk), file = [];
    /* les relais Nostr limitent le débit : au plus ~1 message/s en continu (5 d'un coup), et un message d'état
       (présence, question, cartes lues) remplace le précédent du même genre encore en attente */
    function envoieBrut(txt){ try { ws.send(JSON.stringify(["EVENT", NostrLite.signe({pubkey:pk, created_at:Math.floor(Date.now()/1000), kind:KIND, tags:[["t",k.tag]], content:txt}, sk)])); } catch(e){} }
    function pompeFile(){
      if (pompe) return;
      pompe = setTimeout(()=>{ pompe = null; if (!pret) return;
        const t = Date.now(); jetons = Math.min(5, jetons+(t-remplie)/1100); remplie = t;
        while (file.length && file[0].t < t-20000) file.shift(); // trop vieux : les autres relais l'ont porté
        while (file.length && jetons>=1){ const it = file[0]; envoieBrut(it.txts.shift()); jetons--; it.cle = null; if (!it.txts.length) file.shift(); }
        if (file.length) pompeFile(); }, file.length && jetons<1 ? 400 : 0);
    }
    function ouvre(){
      clearTimeout(minuteur); minuteur=null;
      try { ws = new WebSocket(url); } catch(e){ return plusTard(); }
      const moi = ws;
      /* certains relais gardent les événements « éphémères » et les renvoient à l'abonnement (constaté le 27/09/2026) :
         tout ce qui arrive avant la fin des événements stockés (EOSE) est ignoré, sinon un vieux voyage ou une vieille commande reviendrait */
      ws.onopen = ()=>{ if (moi!==ws) return; pret=true; attente=1500; direct=false; clearTimeout(tDirect); tDirect = setTimeout(()=>{ direct=true; }, 3000);
        ws.send(JSON.stringify(["REQ", sub, {kinds:[KIND], "#t":[k.tag]}])); change(); pompeFile(); };
      ws.onmessage = e=>{ let m; try { m = JSON.parse(e.data); } catch(x){ return; }
        if (m[0]==="EOSE" && m[1]===sub){ direct = true; clearTimeout(tDirect); return; }
        if (m[0]==="EVENT" && m[1]===sub && m[2] && typeof m[2].content==="string"){
          if (!direct || (m[2].created_at||0) < Date.now()/1000-900) return; // stocké, ou vieux de plus d'un quart d'heure
          recoit(m[2].content); }
        else if (m[0]==="OK" && m[2]===false) console.warn("relais", url, m[3]); };
      ws.onclose = ()=>{ if (moi!==ws) return; pret=false; change(); if (!fini) plusTard(); };
      ws.onerror = ()=>{ try { moi.close(); } catch(e){} };
    }
    function plusTard(){ if (minuteur||fini) return; minuteur = setTimeout(()=>{ minuteur=null; if (!fini) ouvre(); }, attente); attente = Math.min(30000, attente*2); }
    ouvre();
    return { nom:url.replace(/^wss:\/\//,""), pret:()=>pret,
      envoie(txts, cle){ if (cle){ const i = file.findIndex(x=>x.cle===cle); if (i>=0) file.splice(i,1); } file.push({cle, txts:txts.slice(), t:Date.now()}); if (file.length>60) file.shift(); pompeFile(); },
      reveille(){ if (!pret && !fini){ attente=1500; if (ws){ try { ws.onclose=null; ws.close(); } catch(e){} } ws=null; ouvre(); } },
      ferme(){ fini=true; clearTimeout(minuteur); try { ws && ws.close(); } catch(e){} } };
  }
  function transportMqtt(url, k, recoit, change){
    if (!window.mqtt) return null;
    const sujet = "bateau-ecole-v2/"+k.tag;
    let c = null;
    try { c = mqtt.connect(url, {clientId:"be_"+rid(8), clean:true, keepalive:30, reconnectPeriod:6000, connectTimeout:10000, protocolVersion:4}); } catch(e){ return null; }
    c.on("connect", ()=>{ c.subscribe(sujet, {qos:0}); change(); });
    c.on("close", change); c.on("offline", change); c.on("error", ()=>{});
    c.on("message", (t,p)=>{ if (t===sujet) recoit(td.decode(p)); });
    return { nom:url.replace(/^wss:\/\//,"").replace(/\/mqtt$/,""), pret:()=>c.connected,
      envoie(txts){ if (c.connected) txts.forEach(txt=>c.publish(sujet, txt, {qos:0})); },
      reveille(){ if (!c.connected){ try { c.reconnect(); } catch(e){} } },
      ferme(){ try { c.end(true); } catch(e){} } };
  }
  function transportLocal(k, recoit, change){ // même navigateur (tests, deux onglets)
    const bc = new BroadcastChannel("bateau-ecole-v2-"+k.tag); bc.onmessage = e=>recoit(e.data); setTimeout(change,0);
    return { nom:"local", pret:()=>true, envoie(txts){ txts.forEach(txt=>bc.postMessage(txt)); }, reveille(){}, ferme(){ bc.close(); } };
  }


  const pilote = new URLSearchParams(location.hash.slice(1)).get("pilote");
  const telephone = pilote !== null;
  const local = location.protocol === "file:" || new URLSearchParams(location.search).get("relais") === "local";
  let actif = null, vue = null, serialisee, revision = 0;

  // Ne pas retarder l'accueil pour le jumelage facultatif.
  function charger(nom) {
    return new Promise((ok, erreur) => {
      const script = document.createElement("script");
      script.src = "vendor/" + nom + ".js";
      script.onload = ok;
      script.onerror = erreur;
      document.head.append(script);
    });
  }

  function invitation(code) {
    const url = new URL(location.href);
    url.search = local && url.protocol !== "file:" ? "?relais=local" : "";
    url.hash = "pilote=" + code;
    const qr = qrcode(0, "M");
    qr.addData(url.href);
    qr.make();
    return { url: url.href, svg: qr.createSvgTag({scalable: true, title: "Ouvrir la télécommande"}) };
  }

  // WebKit peut isoler les BroadcastChannel de deux fichiers locaux. Dans ce
  // cas, les deux fenêtres ouvertes l'une par l'autre échangent les mêmes
  // trames chiffrées. Une origine file: ne peut pas servir de cible explicite.
  function transportFichier(cle, traiter, saluer) {
    let autre = telephone ? window.opener : null;
    function lire(e) {
      if (e.data?.canal !== cle.tag || typeof e.data.trame !== "string" || !e.source) return;
      if (telephone && e.source !== autre) return;
      autre = e.source;
      traiter(e.data.trame);
    }
    window.addEventListener("message", lire);
    setTimeout(saluer, 0);
    return {
      pret: () => autre && !autre.closed,
      envoie: ([trame]) => autre.postMessage({canal: cle.tag, trame}, "*"),
      reveille() {},
      ferme: () => window.removeEventListener("message", lire)
    };
  }

  function brancher(session, cle) {
    const moi = rid(8), transports = [], pairs = new Map(), partis = new Set();
    const { connexion, commander, recevoir } = session.actions;
    let numero = 0, connecte = false, attente = false, dernierAppel = 0;
    let file = Promise.resolve();

    function publier(type, donnees) {
      const brut = te.encode(JSON.stringify({moi, numero: ++numero, telephone, type, revision, ...donnees}));
      file = file.then(async () => {
        if (session !== actif && type !== "fin") return;
        let corps = brut, compresse = 0;
        if (brut.length > 900 && window.CompressionStream) {
          try { corps = await gzip(brut, true); compresse = 1; } catch {}
        }
        const trame = await chiffre(cle, cat(Uint8Array.of(compresse), corps));
        for (const t of transports) if (t.pret()) t.envoie([trame], type);
      }).catch(() => { attente = false; });
      return file;
    }

    function presence() {
      const lie = pairs.size > 0;
      if (lie === connecte) return;
      connecte = lie;
      if (!lie) {
        attente = false;
        if (telephone) revision = -1;
      }
      connexion?.(lie);
    }

    function saluer() {
      // Plusieurs relais peuvent s'ouvrir ou se refermer dans la même seconde.
      if (session !== actif || !telephone || Date.now() - dernierAppel < 700) return;
      dernierAppel = Date.now();
      publier("appel");
    }

    function partager() {
      if (connecte && !telephone) publier("vue", {vue});
    }

    async function traiter(trame) {
      let m;
      try {
        const octets = await dechiffre(cle, trame);
        const brut = octets[0] ? await gzip(octets.subarray(1), false) : octets.subarray(1);
        m = JSON.parse(td.decode(brut));
      } catch { return; }
      if (session !== actif || m?.telephone !== !telephone || typeof m.moi !== "string" || partis.has(m.moi)) return;
      // Une même trame peut arriver plusieurs fois sur des relais différents.
      const precedent = pairs.get(m.moi);
      if (!Number.isSafeInteger(m.numero) || m.numero <= (precedent?.numero || 0)) return;
      if (m.type === "fin") {
        partis.add(m.moi);
        pairs.delete(m.moi);
        presence();
        return;
      }
      pairs.set(m.moi, {numero: m.numero, vu: Date.now()});
      const retour = !connecte;
      presence();
      if (telephone) {
        if (m.type === "vue" && (retour || m.revision > revision)) {
          revision = m.revision;
          attente = false;
          recevoir?.(m.vue);
        } else if (m.type === "present") {
          attente = false;
        }
      } else if (m.type === "appel") {
        if (!precedent || m.revision !== revision) partager();
        else publier("present");
      } else if (m.type === "commande") {
        // Deux clics ou deux télécommandes sur la même vue ne comptent qu'une fois.
        if (m.revision === revision && typeof m.action === "string" && typeof m.valeur === "string") {
          commander?.(m.action, m.valeur);
          if (m.revision !== revision) return; // diffuser() a déjà envoyé la suite
          revision++;
        }
        partager();
      }
    }

    function reveil() {
      if (document.visibilityState === "hidden") return;
      transports.forEach(t => t.reveille());
      saluer();
    }

    if (window.BroadcastChannel) {
      try { transports.push(transportLocal(cle, traiter, saluer)); } catch {}
    }
    if (location.protocol === "file:") transports.push(transportFichier(cle, traiter, saluer));
    if (!local) {
      for (const adresse of RELAIS_DEFAUT) {
        const ouvrir = adresse.startsWith("nostr:") ? transportNostr : transportMqtt;
        const t = ouvrir(adresse.slice(adresse.indexOf(":") + 1), cle, traiter, saluer);
        if (t) transports.push(t);
      }
    }
    if (!transports.length) throw new Error("La liaison locale est indisponible sur ce navigateur.");
    const minuterie = setInterval(() => {
      const maintenant = Date.now();
      for (const [id, pair] of pairs) if (maintenant - pair.vu > 15000) pairs.delete(id);
      presence();
      if (maintenant - dernierAppel >= (connecte ? 4500 : 1000)) saluer();
    }, 1000);
    document.addEventListener("visibilitychange", reveil);
    window.addEventListener("online", reveil);

    session.partager = partager;
    session.commande = (action, valeur) => {
      if (!telephone || !connecte || attente || revision < 0) return false;
      attente = true;
      publier("commande", {action: String(action), valeur: String(valeur)});
      return true;
    };
    session.arreter = () => {
      clearInterval(minuterie);
      document.removeEventListener("visibilitychange", reveil);
      window.removeEventListener("online", reveil);
      pairs.clear();
      presence();
      // Nostr vide sa file au prochain tour de boucle.
      return publier("fin").finally(() => setTimeout(() => transports.forEach(t => t.ferme()), 50));
    };
  }

  async function ouvrir(actions = {}) {
    if (actif) return actif.pret;
    const session = actif = {actions};
    if (telephone) revision = -1;
    session.pret = (async () => {
      const code = telephone ? pilote : rid(16);
      if (!/^[0-9a-f]{32}$/.test(code)) throw new Error("Lien de télécommande invalide.");
      await Promise.all([
        !telephone && !window.qrcode && charger("qrcode"),
        (!local || !SUBTLE) && !window.NostrLite && charger("nostr-lite"),
        !local && !window.mqtt && charger("mqtt.min").catch(() => null)
      ]);
      const qr = telephone ? undefined : invitation(code);
      const cle = await cles(code);
      if (actif !== session) return;
      brancher(session, cle);
      return qr;
    })();
    try { return await session.pret; }
    catch (e) { if (actif === session) fermer(); throw e; }
  }

  function diffuser(etat) {
    if (telephone) return;
    const texte = JSON.stringify(etat);
    if (texte === serialisee) return;
    serialisee = texte;
    vue = JSON.parse(texte);
    revision++;
    actif?.partager?.();
  }

  function fermer() {
    const session = actif;
    actif = null;
    return session?.arreter?.();
  }

  return { telephone, ouvrir, diffuser, fermer,
    envoyer: (action, valeur = "") => actif?.commande?.(action, valeur) || false };
})();
