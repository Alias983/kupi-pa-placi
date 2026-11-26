// Početni "seeded" oglasi sa realnim i duhovitim promašajima iz Srbije
export const INITIAL_POSTS = [
  {
    id: "post-1",
    title: "Viseća fotelja za 'opuštanje' (više za prelom kičme)",
    description: "Na slici sa Temua u njoj leži nasmejana žena sa knjigom u idiličnoj bašti. Uživo je stigla mrežica za čuvanje krompira u koju ne može ni mačka da sedne bez opasnosti po život. Nikad korišćeno, plačem od smeha svaki put kad je pogledam.",
    category: "Kućni haos",
    deal_type: "poklanjam", // poklanjam, menjam, simbolicno
    price_rsd: 0,
    city: "Beograd (Vračar)",
    contact_type: "instagram", // viber, whatsapp, instagram
    contact_value: "jeca_bgd",
    img_expected: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80",
    img_reality: "https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=800&q=80",
    votes: {
      saucesce: 42,
      vristim: 128,
      dajMeni: 9
    },
    created_at: "Pre 2 sata",
    status: "active"
  },
  {
    id: "post-2",
    title: "Večernja 'svilena' haljina za svadbu (stigao padobran)",
    description: "Trebalo je da bude glamurozna smaragdno zelena haljina od teške svile. Stigla je šuškava najlon kesa koja stvara statički elektricitet i privlači sve dlake u radijusu od 5 metara. Menjam za 2 kg domaćih jabuka ili flašu kisele vode.",
    category: "Moda",
    deal_type: "menjam",
    price_rsd: null,
    city: "Novi Sad (Liman)",
    contact_type: "whatsapp",
    contact_value: "0641234567",
    img_expected: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    img_reality: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    votes: {
      saucesce: 65,
      vristim: 214,
      dajMeni: 14
    },
    created_at: "Pre 4 sata",
    status: "active"
  },
  {
    id: "post-3",
    title: "Smart 'LED' noćna lampa u obliku meseca",
    description: "Mislio sam da pravim ambijent za devojku. Lampa sija kao far od Golfa dvojke i zuji na frekvenciji koja tera pse na zavijanje. Dajem za simboličnih 300 dinara samo da mi ne blješti po sobi.",
    category: "Gadgeti",
    deal_type: "simbolicno",
    price_rsd: 300,
    city: "Kragujevac (Centar)",
    contact_type: "viber",
    contact_value: "0609876543",
    img_expected: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=800&q=80",
    img_reality: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80",
    votes: {
      saucesce: 18,
      vristim: 89,
      dajMeni: 22
    },
    created_at: "Pre 6 sati",
    status: "active"
  },
  {
    id: "post-4",
    title: "Silikonski držač sapuna u obliku mačke (WTF kategorija)",
    description: "Ne znam šta sam gledao kad sam naručivao. Uživo izgleda kao vanzemaljac koji pati. Sapun stalno ispada, a dete se uplašilo kad je ušlo u kupatilo. Poklanjam nekom ko ima specifičan smisao za humor.",
    category: "WTF",
    deal_type: "poklanjam",
    price_rsd: 0,
    city: "Niš (Medijana)",
    contact_type: "instagram",
    contact_value: "marko_nis",
    img_expected: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    img_reality: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80",
    votes: {
      saucesce: 31,
      vristim: 340,
      dajMeni: 5
    },
    created_at: "Juče",
    status: "active"
  }
];

export const CATEGORIES = ["Sve kategorije", "Moda", "Gadgeti", "Kućni haos", "WTF"];
export const DEAL_TYPES = [
  { id: "all", label: "Sve ponude" },
  { id: "poklanjam", label: "🎁 Poklanjam (Džabe)" },
  { id: "menjam", label: "🔄 Menjam za sitnicu" },
  { id: "simbolicno", label: "💰 Simbolično (do 500 RSD)" }
];
