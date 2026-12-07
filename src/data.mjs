// The content of the site. Numbers here are the facts of the piece record (piece.yaml).

export const brand = {
  name: "Perdah Oto Bakım",
  short: "Perdah",
  tagline: "İyi bakılan araba belli olur.",
  band: "Konsept çalışma. Gerçek bir işletme değildir.",
  phone: "+90 000 000 00 00",
  whatsapp: "+90 000 000 00 01",
  district: "Maslak, Sarıyer",
  address: "Maslak Mah. Cilacı Sok. No: 7, Sarıyer / İstanbul",
  hours: [
    { days: "Pazartesi – Cumartesi", open: "09:00", close: "20:00", dow: [1, 2, 3, 4, 5, 6] },
    { days: "Pazar", open: "10:00", close: "17:00", dow: [0] },
  ],
};

export const classes = [
  { id: "a", name: "Hatchback / Sedan", short: "Sedan" },
  { id: "b", name: "SUV / Crossover", short: "SUV" },
  { id: "c", name: "Büyük SUV / Van", short: "Büyük SUV" },
];

export const services = [
  {
    slug: "kopuklu-el-yikama",
    name: "Köpüklü El Yıkama",
    menu: "Köpüklü el yıkama",
    line: "İç-dış. Ön yıkama köpüğü, iki kova, ayrı jant fırçası.",
    duration: "45 dakika",
    prices: [750, 900, 1050],
    media: "yikama",
    extra: ["yikama-2", "yikama-3"],
    lead: "Fırçalı makineden geçen her araba biraz daha matlaşır. Biz elde yıkıyoruz: önce köpük kiri kaldırır, sonra yumuşak sünger ve iki kova ile boyaya kum sürtmeden ilerleriz.",
    includes: [
      "Basınçlı suyla ön yıkama ve kalın köpük",
      "İki kova yöntemiyle elde yıkama",
      "Jant, lastik ve davlumbazlar ayrı fırçayla",
      "İç vakum, torpido, konsol ve kapı içleri",
      "Camlar içten ve dıştan",
      "Mikrofiberle kurulama, kapı eşikleri dahil",
    ],
    steps: [
      ["Ön yıkama", "Basınçlı su ve köpük kirin çoğunu dokunmadan alır."],
      ["Elde yıkama", "Üstten alta, her panelde süngeri durulayarak."],
      ["Detay", "Arma çevresi, ızgara ve jant içleri yumuşak fırçayla."],
      ["Kurulama", "Leke kalmaması için mikrofiber ve hava ile."],
    ],
    note: "Randevusuz gelebilirsiniz. Sıra varsa bekleme salonunda çayınızı içersiniz.",
  },
  {
    slug: "detayli-ic-temizlik",
    name: "Detaylı İç Temizlik",
    menu: "Detaylı iç temizlik",
    line: "Koltuk, tavan, taban, konsol. Sabah bırakın, akşam alın.",
    duration: "6 saat",
    prices: [4500, 5500, 6500],
    media: "ic-detay",
    extra: ["ic-detay-2", "kurulama"],
    lead: "Kokunun, lekenin ve tuş aralarındaki tozun yıkamayla işi yoktur. Koltukları, tavanı ve tabanı yıkar; konsolu, ızgaraları ve dikişleri fırçayla tek tek gezeriz.",
    includes: [
      "Koltuk, tavan ve taban halısı yıkama",
      "Deri temizliği ve besleme",
      "Konsol, havalandırma ızgaraları ve tuş araları fırçayla",
      "Kapı içleri, direkler ve bagaj",
      "Buharla hijyen ve koku giderme",
      "Camlar ve ekranlar iz bırakmadan",
    ],
    steps: [
      ["Boşaltma", "Eşyalarınızı poşetleyip size teslim ederiz."],
      ["Yıkama", "Kumaşa ve deriye ayrı ürün, ayrı fırça."],
      ["Detay", "Izgaralar, tuş araları, dikişler."],
      ["Kurutma", "Araç nemli teslim edilmez."],
    ],
    note: "Araç aynı gün teslim edilir. Çocuk koltuğu varsa söyleyin, onu da yıkayalım.",
  },
  {
    slug: "pasta-cila",
    name: "Pasta Cila ve Boya Düzeltme",
    menu: "Pasta cila, boya düzeltme",
    line: "Hareler ve ince çizikler gider, boya derinliğini geri kazanır.",
    duration: "1 gün",
    prices: [8500, 10000, 12000],
    media: "pasta-cila",
    extra: ["pasta-cila-2", "pasta-cila-3"],
    lead: "Güneşte görünen o örümcek ağı çizikler boyanın en üst katındadır. Önce ne kadar vernik olduğunu ölçer, sonra gerektiği kadarını alırız. Fazlasını değil.",
    includes: [
      "Boya kalınlığı ölçümü: her panelde 5 nokta",
      "Kil ile yüzey temizliği",
      "Çizik ve hare için aşamalı pasta",
      "Parlaklık için ince cila",
      "Plastik ve lastik aksamın maskelenmesi",
      "Boyayı koruyan son kat",
    ],
    steps: [
      ["Ölçüm", "Boyalı ya da inceltilmiş parça varsa işe başlamadan söyleriz."],
      ["Hazırlık", "Yıkama, kil, maskeleme."],
      ["Düzeltme", "Panel panel, ışık altında kontrol ederek."],
      ["Son kat", "Parlaklığı kapatan koruma."],
    ],
    note: "Derin, tırnağa takılan çizikler pasta ile gitmez. Hangisinin gideceğini aracı görünce söyleriz.",
  },
  {
    slug: "seramik-kaplama",
    name: "Seramik Kaplama",
    menu: "Seramik kaplama",
    line: "Boya düzeltme dahil. Su tutmayan, kolay temizlenen yüzey.",
    duration: "2 gün",
    warranty: "3 yıl garanti",
    prices: [18000, 21000, 25000],
    media: "seramik",
    extra: ["seramik-2", "silme"],
    lead: "Seramik, düzeltilmiş boyanın üstüne çekilen sert ve su itici bir kattır. Araba daha geç kirlenir, daha kolay yıkanır, parlaklığını korur. Taş vuruğunu durdurmaz; onun işi PPF.",
    includes: [
      "Pasta cila ve boya düzeltme dahil",
      "Yağ alma ve yüzey hazırlığı",
      "Boyaya seramik kaplama, kabinde kürleme",
      "Jantlara ve camlara su itici kaplama",
      "Yazılı garanti belgesi",
      "İlk bakım yıkaması bizden",
    ],
    steps: [
      ["Düzeltme", "Kaplama, altındaki boyayı olduğu gibi kilitler. Önce boyayı düzeltiriz."],
      ["Uygulama", "Kapalı kabinde, panel panel."],
      ["Kürleme", "Araç bir gece atölyede kalır."],
      ["Teslim", "Bakımını nasıl yapacağınızı anlatırız."],
    ],
    note: "Kaplamadan sonra araç 7 gün yıkanmaz.",
  },
  {
    slug: "ppf-boya-koruma-filmi",
    name: "PPF Boya Koruma Filmi",
    menu: "PPF boya koruma filmi",
    line: "Taş vuruğuna ve çiziğe karşı şeffaf film. Ön paket ya da tam kaplama.",
    duration: "1 – 3 gün",
    warranty: "10 yıl üretici garantisi",
    prices: [28000, 32000, 36000],
    priceNote: "ön paket",
    packages: [
      { name: "Ön paket", detail: "Ön tampon, kaput, ön çamurluklar, aynalar ve farlar", duration: "1 gün", prices: [28000, 32000, 36000] },
      { name: "Tam kaplama", detail: "Aracın boyalı bütün yüzeyleri", duration: "3 gün", prices: [75000, 85000, 98000] },
    ],
    media: "ppf",
    extra: ["olcum", "yansima"],
    lead: "Otoyolda öndeki kamyondan gelen taş, boyaya değil filme vurur. TPU film ince çizikleri ısıyla kendi kapatır. Hangi filmi taktığımızı ve garantinin neyi kapsadığını yazılı veririz.",
    includes: [
      "Araca özel plotter kesim, boyaya bıçak değmez",
      "Kenar dönüşleri: film panelin arkasına sarılır",
      "Kendini yenileyen TPU film",
      "Sararma, çatlama ve kenar kalkmasına karşı garanti",
      "Garanti belgesi üreticinin sistemine kaydedilir",
      "İlk kontrol ücretsiz",
    ],
    steps: [
      ["Ölçüm", "Boya kalınlığına bakarız. Sonradan boyanmış parçayı baştan söyleriz."],
      ["Hazırlık", "Yıkama, kil, gerekiyorsa düzeltme."],
      ["Uygulama", "Kapalı kabinde, tozdan uzak."],
      ["Kontrol", "Kenarlar ve köşeler ışık altında tek tek."],
    ],
    note: "PPF sonrası ilk yıkama 48 saat sonra yapılır.",
  },
  {
    slug: "cam-filmi",
    name: "Cam Filmi",
    menu: "Cam filmi",
    line: "Isıyı ve UV'yi keser. Yasal sınırın içinde kalırız.",
    duration: "3 saat",
    warranty: "5 yıl garanti",
    prices: [6500, 7500, 8500],
    media: "cam-filmi",
    extra: ["firca", "kurulama"],
    lead: "İyi film arabayı serin tutar, döşemeyi güneşten korur, gece görüşünü bozmaz. Ön cama ve ön yan camlara yasal sınırı aşan koyulukta film takmıyoruz.",
    includes: [
      "Isı ve UV kesen film",
      "Arka ve yan camlar için koyuluk seçenekleri",
      "Eski filmin sökümü ve yapışkan temizliği",
      "Kabarma ve solmaya karşı garanti",
      "Yazılı garanti belgesi",
    ],
    steps: [
      ["Seçim", "Örnek camlarda koyuluğa birlikte bakarız."],
      ["Kesim", "Film cama göre kesilir."],
      ["Uygulama", "Toz kalmaması için kapalı kabinde."],
      ["Kuruma", "Camları birkaç gün açmamanızı isteriz."],
    ],
    note: "Hangi cama hangi filmin uygun olduğunu aracı görünce söyleriz.",
  },
];

export const membership = {
  name: "Perdah Üyelik",
  prices: [2400, 2900, 3400],
  items: [
    "Ayda 4 iç-dış köpüklü el yıkama",
    "3 ayda bir hızlı cila ücretsiz",
    "Diğer bütün işlemlerde %10 indirim",
    "Randevuda öncelik",
    "Taahhüt yok, istediğiniz ay bırakırsınız",
  ],
};

export const steps = [
  { title: "Ölçeriz", text: "İşe boya kalınlığını ölçerek başlarız: her panelde 5 nokta. Boyalı parça varsa siz de görürsünüz.", media: "olcum" },
  { title: "Yıkarız", text: "Köpük, iki kova, ayrı jant fırçası. Sonraki her iş temiz yüzeyde yapılır.", media: "yikama-3" },
  { title: "Düzeltiriz", text: "Hareleri ve ince çizikleri ışık altında, panel panel alırız.", media: "pasta-cila-3" },
  { title: "Koruruz", text: "Seramik ya da film. Hangisinin size yaradığını aracı ve yolunuzu dinleyip söyleriz.", media: "silme" },
  { title: "Teslim ederiz", text: "Her araç çıkmadan önce 12 noktada kontrol edilir. Anahtarı ondan sonra veririz.", media: "yansima" },
];

export const gallery = [
  { src: "g-kopuk", alt: "Beyaz bir otomobilin kapısına köpük püskürten çalışan", span: "wide" },
  { src: "g-v-firca", alt: "Köpüklü kaportada gezen detay fırçası", span: "tall", video: true },
  { src: "g-sunger", alt: "Köpüklü yan aynayı süngerle yıkayan el", span: "" },
  { src: "g-stop", alt: "Islak siyah bir otomobilde yanan stop lambası", span: "" },
  { src: "g-camurluk", alt: "Beyaz bir otomobilin çamurluğunu silen çalışan", span: "" },
  { src: "g-v-kapi", alt: "Beyaz bir otomobilin kapısından süzülen köpük", span: "tall", video: true },
  { src: "g-sis", alt: "Kabinde basınçlı suyla durulanan siyah otomobil", span: "wide" },
  { src: "g-far", alt: "Köpük içinde siyah bir otomobilin farı", span: "" },
];

// Reels: web copies of the piece's films (media/reel-<slug>.mp4 + .webp). Empty list = no section.
export const reels = [
  { slug: "yikama", title: "Köpüklü el yıkama", note: "Yedi adımda, elde" },
  { slug: "pasta-cila", title: "Pasta cila", note: "Aynı boya, bir gün sonra" },
  { slug: "uyelik", title: "Perdah Üyelik", note: "Ayda dört yıkama, tek fiyat" },
];

export const faq = [
  ["Randevusuz gelebilir miyim?", "Yıkama için evet. Sıra varsa beklersiniz, iş 45 dakika sürer. Diğer işlemler kabin ayırdığımız için randevuyla."],
  ["Aracımı siz alıp getiriyor musunuz?", "Sarıyer, Beşiktaş ve Şişli'de detaylı işlemler için aracı kapınızdan alıp aynı yere teslim ediyoruz. Ücreti yok."],
  ["Seramik mi yaptırayım, PPF mi?", "Seramik parlaklık ve kolay temizlik verir, taş vuruğunu durdurmaz. PPF darbeyi ve çiziği filmde tutar. Çok otoyol yapan araçta ön pakete PPF, kalanına seramik öneriyoruz."],
  ["PPF sararır mı, sökünce iz kalır mı?", "TPU film kullanıyoruz. Sararma, çatlama ve kenar kalkmasına karşı 10 yıl üretici garantili. Orijinal boyada söküm iz bırakmaz. Sonradan boyanmış parçayı ölçümde görür, işe başlamadan söyleriz."],
  ["Cam filmi muayenede sorun olur mu?", "Ön cama ve ön yan camlara yasal sınırı aşan koyulukta film takmıyoruz. Hangi cama hangi filmin uygun olduğunu aracı görünce söyleriz."],
  ["Fiyat aracı görünce değişir mi?", "Menüdeki fiyatlar araç sınıfına göredir ve KDV dahildir. Boya çok yıpranmışsa ya da eski film sökülecekse ek iş çıkar. Onu da başlamadan söyleriz, onayınız olmadan yapmayız."],
];

export const tl = (n) => n.toLocaleString("tr-TR").replace(/,/g, ".");
