/* Ports propres aux escales. Repères et provenance : outils/ports/README.md. */
const PORTS = {
  "Marseille": {
    "atlas": 0,
    "repere": "Vieux-Port et Notre-Dame de la Garde",
    "zone": [
      4,
      184,
      627,
      413
    ]
  },
  "Barcelone": {
    "atlas": 0,
    "repere": "Sagrada Família et façades méditerranéennes",
    "zone": [
      643,
      178,
      608,
      422
    ]
  },
  "Tanger": {
    "atlas": 0,
    "repere": "Médina blanche et remparts de la kasbah",
    "zone": [
      4,
      725,
      633,
      352
    ]
  },
  "Lisbonne": {
    "atlas": 0,
    "repere": "Tour de Belém et façades lisboètes",
    "zone": [
      641,
      735,
      613,
      349
    ]
  },
  "Îles Canaries": {
    "atlas": 1,
    "repere": "Teide et architecture canarienne",
    "zone": [
      9,
      253,
      632,
      381
    ]
  },
  "Dakar": {
    "atlas": 1,
    "repere": "Phare des Mamelles et pirogues",
    "zone": [
      641,
      187,
      604,
      450
    ]
  },
  "Rio de Janeiro": {
    "atlas": 1,
    "repere": "Pain de Sucre et Christ du Corcovado",
    "zone": [
      3,
      727,
      638,
      419
    ]
  },
  "Buenos Aires": {
    "atlas": 1,
    "repere": "Puerto Madero et Puente de la Mujer",
    "zone": [
      641,
      810,
      609,
      336
    ]
  },
  "Ushuaïa": {
    "atlas": 2,
    "repere": "Canal Beagle et montagnes de Terre de Feu",
    "zone": [
      4,
      245,
      629,
      348
    ]
  },
  "Île de Pâques": {
    "atlas": 2,
    "repere": "Moaïs et côte volcanique",
    "zone": [
      644,
      248,
      604,
      351
    ]
  },
  "Galápagos": {
    "atlas": 2,
    "repere": "Rivage volcanique et cactus des Galápagos",
    "zone": [
      4,
      764,
      627,
      334
    ]
  },
  "Acapulco": {
    "atlas": 2,
    "repere": "Fort San Diego et falaises de la baie",
    "zone": [
      635,
      770,
      618,
      336
    ]
  },
  "San Francisco": {
    "atlas": 3,
    "repere": "Golden Gate et maisons en pente",
    "zone": [
      3,
      219,
      624,
      380
    ]
  },
  "Hawaï": {
    "atlas": 3,
    "repere": "Honolulu et le cratère Diamond Head",
    "zone": [
      632,
      290,
      617,
      307
    ]
  },
  "Tokyo": {
    "atlas": 3,
    "repere": "Rainbow Bridge et Tokyo Tower",
    "zone": [
      3,
      741,
      623,
      403
    ]
  },
  "Shanghai": {
    "atlas": 3,
    "repere": "Perle de l’Orient et silhouette de Pudong",
    "zone": [
      634,
      656,
      613,
      495
    ]
  },
  "Baie d'Along": {
    "atlas": 4,
    "repere": "Pitons calcaires et jonque",
    "zone": [
      5,
      195,
      620,
      409
    ]
  },
  "Singapour": {
    "atlas": 4,
    "repere": "Marina Bay Sands et Merlion",
    "zone": [
      631,
      199,
      617,
      406
    ]
  },
  "Bali": {
    "atlas": 4,
    "repere": "Porte fendue et toits de temples balinais",
    "zone": [
      8,
      756,
      617,
      381
    ]
  },
  "Sydney": {
    "atlas": 4,
    "repere": "Opéra et Harbour Bridge",
    "zone": [
      631,
      827,
      616,
      308
    ]
  },
  "La Réunion": {
    "atlas": 5,
    "repere": "Saint-Denis, cases créoles et reliefs",
    "zone": [
      0,
      256,
      631,
      374
    ]
  },
  "Madagascar": {
    "atlas": 5,
    "repere": "Nosy Be, port de Hell-Ville et collines",
    "zone": [
      638,
      284,
      616,
      347
    ]
  },
  "Zanzibar": {
    "atlas": 5,
    "repere": "Stone Town et boutre",
    "zone": [
      0,
      763,
      631,
      339
    ]
  },
  "Bombay": {
    "atlas": 5,
    "repere": "Gateway of India et Taj Mahal Palace",
    "zone": [
      635,
      718,
      619,
      390
    ]
  },
  "Canal de Suez": {
    "atlas": 6,
    "repere": "Canal rectiligne et phare de Port-Saïd",
    "zone": [
      8,
      213,
      611,
      401
    ]
  },
  "Athènes": {
    "atlas": 6,
    "repere": "Acropole et port du Pirée",
    "zone": [
      627,
      267,
      619,
      351
    ]
  },
  "Naples": {
    "atlas": 6,
    "repere": "Castel dell’Ovo et Vésuve",
    "zone": [
      7,
      804,
      612,
      305
    ]
  },
  "Ajaccio": {
    "atlas": 6,
    "repere": "Citadelle, cathédrale et montagnes corses",
    "zone": [
      627,
      824,
      617,
      291
    ]
  }
};

const Ports = (() => {
  const images = new Map(), vues = new Map();
  function vueNoel(ville){
    if(!window.NoelVoyage?.actif())return null;
    const escale=window.NoelDonnees?.escales.find(e=>e.ville===ville);
    if(!escale)return null;
    const cle="noel:"+escale.id;
    if(!vues.has(cle)){
      // Une même côte accompagne l'arrivée puis le départ suivant. Le cadrage
      // provisoire réserve sa place sans afficher l'île de sable en attendant.
      const v={noel:true,repere:escale.nom,zone:[0,0,3,2],image:null};
      const chemin=window.NoelImages?.src(escale.image);
      if(chemin){
        const im=new Image();im.decoding="async";
        im.onload=()=>{v.zone=[0,0,im.naturalWidth,im.naturalHeight];};
        im.onerror=()=>window.NoelImages?.indisponible(escale.image);
        v.image=im;im.src=chemin;
      }
      vues.set(cle,v);
    }
    return vues.get(cle);
  }
  function vue(ville){
    const noel=vueNoel(ville);if(noel)return noel;
    if(vues.has(ville)) return vues.get(ville);
    const p=PORTS[ville];
    if(!p) return null;
    if(!images.has(p.atlas)){
      const im=new Image(); im.decoding="async"; im.src=`img/ports-${p.atlas}.webp`;
      images.set(p.atlas,im);
    }
    const v={...p,image:images.get(p.atlas)};
    vues.set(ville,v);
    return v;
  }
  return {vue};
})();

