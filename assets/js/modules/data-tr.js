/* Türkçe Müfredat Verileri, Diyaloglar ve Quiz Soruları (MEB 4. Sınıf Fen Bilimleri) */
const CONTENT_TR = {
  evidenceCards: {
    ship: {
      title: "Ufukta Kaybolan Gemi",
      svgKey: "evidenceShip",
      description: "Limandan uzaklaşan bir geminin önce gövdesi, en son ise direğindeki bayrağı gözden kaybolur. Eğer Dünya düz olsaydı geminin tamamı aynı anda küçülerek kaybolurdu."
    },
    shadow: {
      title: "Gölge Boylarının Değişimi",
      svgKey: "evidenceShadow",
      description: "Aynı anda farklı şehirlerde yere dikilen çubukların gölge boyları birbirinden farklıdır. Bu durum Güneş ışınlarının eğik bir yüzeye geldiğini kanıtlar."
    },
    satellite: {
      title: "Uzaydan Çekilen Uydu Fotoğrafları",
      svgKey: "evidenceSatellite",
      description: "Uzaya gönderilen yapay uydular ve astronotlar tarafından çekilen fotoğraflar, Dünya'mızın küre şeklinde olduğunu doğrudan göstermektedir."
    }
  },

  layerColors: {
    "crust": "#78350F",
    "mantle": "#DC2626",
    "outer-core": "#F97316",
    "inner-core": "#FACC15"
  },

  layerHints: {
    "crust": "İpucu: Yer kabuğu üzerinde yaşadığımız en dış ve en ince katmandır.",
    "mantle": "İpucu: Manto, yer kabuğunun hemen altında yer alan sıcak katmandır.",
    "outer-core": "İpucu: Dış çekirdek, manto ile en içteki çekirdek arasında bulunur.",
    "inner-core": "İpucu: İç çekirdek Dünya'nın tam merkezindeki en sıcak bölümdür.",
    "atmosphere": "İpucu: Hava küre (Atmosfer) Dünya'yı saran ve bulutların bulunduğu katmandır.",
    "hydrosphere": "İpucu: Su küre (Hidrosfer) okyanusları, denizleri ve nehirleri kapsar.",
    "lithosphere": "İpucu: Taş küre (Litosfer) dağları, kayaları ve toprağı oluşturur.",
    "biosphere": "İpucu: Canlı küre (Biyosfer) ağaçların, hayvanların ve insanların yaşadığı alandır."
  },

  quizQuestions: [
    {
      question: "1. Gece ve gündüzün birbirini takip etmesinin temel sebebi nedir?",
      options: [
        { text: "Dünya'nın kendi ekseni etrafında dönmesi", correct: true },
        { text: "Dünya'nın Güneş etrafında dolanması", correct: false, hint: "Tekrar düşün! Güneş etrafında dolanma 365 gün sürer. Günlük döngüyü sağlayan hareket hangisiydi?" },
        { text: "Güneş'in Dünya etrafında dönmesi", correct: false, hint: "Unutma: Güneş sabit durur, hareket eden gezegenimiz Dünya'dır." }
      ]
    },
    {
      question: "2. Dünya'nın Güneş etrafındaki bir tam dolanma hareketi ne kadar sürer?",
      options: [
        { text: "24 saat (1 gün)", correct: false, hint: "24 saat Dünya'nın kendi ekseni etrafındaki dönüş süresidir." },
        { text: "365 gün 6 saat (1 yıl)", correct: true },
        { text: "30 gün (1 ay)", correct: false, hint: "Yörünge simülatöründeki sayaç kaç güne ulaştığında tam tur tamamlanmıştı?" }
      ]
    },
    {
      question: "3. Dünya'nın en sıcak ve en içte yer alan katmanı hangisidir?",
      options: [
        { text: "Yer Kabuğu", correct: false, hint: "Yer kabuğu üzerinde yaşadığımız en dış katmandır." },
        { text: "Manto", correct: false, hint: "Manto çok sıcaktır ama en merkezdeki katman değildir." },
        { text: "İç Çekirdek", correct: true }
      ]
    }
  ]
};