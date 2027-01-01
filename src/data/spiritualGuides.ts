export type SpiritualGuide = {
  slug: string; title: string; accent: string; description: string; image: string;
  introTitle: string; intro: string[]; guideTitle: string; guide: string[];
  faqs: [string, string][]; related: string[];
};

export const spiritualGuides: SpiritualGuide[] = [
  {
    "slug": "spirituel-danismanlik",
    "title": "Spiritüel danışmanlık nedir?",
    "accent": "Kendi yaşam temalarını keşfet.",
    "description": "Spiritüel danışmanlığın kapsamını, online birebir görüşmelerin nasıl ilerlediğini ve kendine hangi soruları sorabileceğini öğren.",
    "image": "/images/page-heroes/kozmik-enerji.webp",
    "introTitle": "Spiritüel danışmanlık nasıl ilerler?",
    "intro": [
      "Spiritüel danışmanlık, yaşamındaki tekrarları, değerlerini ve içsel ihtiyaçlarını sembolik bir çerçevede ele almana alan açan bir farkındalık görüşmesidir. Bir görüşmede hangi konuyu konuşmak istediğini sen belirlersin.",
      "GoldKozmos’ta online birebir çalışmalarda önce ihtiyaçların ve beklentilerin konuşulur. Seçilen çalışma alanına göre niyet, özdeğer, sınırlar veya enerji farkındalığı üzerine ilerlenir. Görüşmenin süresi ve ücreti ilgili çalışma sayfasında belirtilir."
    ],
    "guideTitle": "Görüşme öncesi kendine sorabileceğin sorular",
    "guide": [
      "Şu anda beni en çok yoran tekrar eden durum hangisi? Somut bir örnek seçmek görüşmenin odağını netleştirebilir.",
      "Bu konuda neyi değiştirmek kendi etkimde? Bir başkasının kararlarını kontrol etme beklentisi yerine kendi seçeneklerini belirleyebilirsin.",
      "Hangi bilgileri paylaşmak istiyorum? Özel ayrıntılarını paylaşmak zorunda değilsin. Görüşmenin sınırlarını baştan konuşabilirsin."
    ],
    "faqs": [
      [
        "Online spiritüel danışmanlık nasıl yapılır?",
        "Çalışmaya göre görüşme biçimi ve süre değişebilir. Birebir rezonans görüşmeleri WhatsApp üzerinden görüntülü yapılır; seçenekleri ilgili sayfadan inceleyebilirsin."
      ],
      [
        "Spiritüel danışmanlık terapi yerine geçer mi?",
        "Hayır. Spiritüel farkındalık görüşmeleri psikoterapi, tıbbi değerlendirme veya tedavinin yerine geçmez. Sağlıkla ilgili ihtiyaçların için yetkin bir uzmana başvur."
      ]
    ],
    "related": [
      "/ruhsal-sifa",
      "/ruhsal-denge",
      "/kozmik-enerji"
    ]
  },
  {
    "slug": "ruhsal-sifa",
    "title": "Ruhsal şifa nedir?",
    "accent": "İç dünyana özenle yaklaş.",
    "description": "Ruhsal şifa kavramını, duygusal yükleri fark etmeye yönelik günlük pratikleri ve spiritüel çalışmaların sınırlarını keşfet.",
    "image": "/images/page-heroes/ruhsal-arinma.webp",
    "introTitle": "Ruhsal şifa kavramı neyi anlatır?",
    "intro": [
      "Ruhsal şifa ifadesi spiritüel geleneklerde kişinin iç dünyasını, anlam arayışını ve duygusal deneyimlerini gözlemlemesini anlatmak için kullanılır. Herkesin bu kavrama yüklediği anlam farklı olabilir.",
      "Bir kayıp, değişim veya yorucu dönem sonrasında kendine zaman ayırmak isteyebilirsin. Duygularını adlandırmak ve ihtiyaçlarını fark etmek bu yaklaşımın günlük hayata taşınabilecek yönleridir. Bu kavram bir hastalığın iyileşeceğine dair güvence vermez."
    ],
    "guideTitle": "Kendine alan açmak için üç adım",
    "guide": [
      "Duygunu adlandır. Bugün baskın olan hissi ve bu hissin hangi durumlarda ortaya çıktığını kısa bir notla kaydet.",
      "İhtiyacını ayırt et. Dinlenme, bir konuşma, sınır koyma veya destek isteme ihtiyacından hangisi öne çıkıyor?",
      "Küçük bir adım seç. Güvendiğin biriyle konuşmak veya dinlenmek gibi uygulanabilir bir adımı planla."
    ],
    "faqs": [
      [
        "Ruhsal şifa ile ruhsal arınma aynı mı?",
        "Kavramlar örtüşebilir. Arınma daha çok yükleri bırakma niyetini, ruhsal şifa ise iç dünyaya özen gösterme yaklaşımını anlatabilir."
      ],
      [
        "Ruhsal çalışma sağlık sorunlarını tedavi eder mi?",
        "Bunun için güvenilir bir tedavi kanıtı yoktur. Belirti veya sağlık kaygın varsa sağlık uzmanına başvur; spiritüel uygulamalar tedavinin yerini almaz."
      ]
    ],
    "related": [
      "/ruhsal-arinma",
      "/ruhsal-denge",
      "/spirituel-danismanlik"
    ]
  },
  {
    "slug": "karma-arinmasi",
    "title": "Karma arınması nedir?",
    "accent": "Tekrarlayan örüntülerini gözlemle.",
    "description": "Karma temizliği ve arınması kavramlarını, tekrar eden yaşam döngüleriyle ilişkisini ve spiritüel farkındalık yaklaşımını incele.",
    "image": "/energy/karma-temizligi.webp.jpeg",
    "introTitle": "Karma ve tekrar eden yaşam temaları",
    "intro": [
      "Karma farklı inanç ve geleneklerde farklı anlamlar taşır. Günlük spiritüel kullanımda karma arınması, tekrar ettiğini düşündüğün davranışları ve bunlarla ilgili niyetlerini gözden geçirme çalışması olarak ele alınabilir.",
      "Benzer bir durumla karşılaştığında verdiğin tepkileri incelemek, değişebilecek alışkanlıkları görmene yardımcı olabilir. Yaşadığın zorlukların bir ceza olduğu veya yalnızca sana bağlı olduğu varsayılmaz."
    ],
    "guideTitle": "Bir döngüyü incelemek için",
    "guide": [
      "Son zamanlarda tekrar ettiğini fark ettiğin bir durumu seç. Nerede, kimlerle ve hangi koşullarda ortaya çıktığını yaz.",
      "Tepkini ve ihtiyacını ayır. Örneğin bir isteğe hemen evet demenin arkasında onay ihtiyacı olabilir.",
      "Bir sonraki benzer durumda deneyebileceğin farklı ve küçük bir tepki belirle. Değişimi zaman içinde gözlemle."
    ],
    "faqs": [
      [
        "Karma temizliği geçmişi siler mi?",
        "Geçmiş olayları değiştirdiği veya doğaüstü bir yükü kesin olarak kaldırdığı doğrulanamaz. Çalışma, deneyimlerini sembolik olarak değerlendirmene odaklanır."
      ],
      [
        "Atalardan gelen bağlar da ele alınır mı?",
        "Aile içinde öğrenilen inançları ve tekrar eden davranışları gözlemlemek bu temayla birlikte ele alınabilir. Her ailenin deneyimi farklıdır."
      ]
    ],
    "related": [
      "/enerji-temizligi",
      "/ruhsal-arinma",
      "/spirituel-danismanlik"
    ]
  },
  {
    "slug": "nazar-arinmasi",
    "title": "Nazar arınması nedir?",
    "accent": "Kişisel alanını fark et.",
    "description": "Nazar temizliği kavramını, korunma niyetlerini, kişisel sınırları ve güvenli günlük farkındalık adımlarını öğren.",
    "image": "/energy/nazar-temizligi.webp.jpeg",
    "introTitle": "Nazar kavramına nasıl yaklaşılır?",
    "intro": [
      "Nazar, kültürel ve spiritüel geleneklerde başkalarının bakışıyla ilişkilendirilen bir inançtır. Nazar arınması çalışmalarında kişi, kendisini yoran etkileşimleri ve kişisel alanına dair ihtiyaçlarını gözlemleyebilir.",
      "Yorgunluk, huzursuzluk veya yaşanan olumsuzluklar nazarın kanıtı değildir. Bu hislerin fiziksel, duygusal ve çevresel nedenleri olabilir. Çalışmanın amacı korkuyu artırmadan sınırlarını ve günlük ihtiyaçlarını değerlendirmektir."
    ],
    "guideTitle": "Kişisel alanını desteklemek için",
    "guide": [
      "Seni yoran ortamı veya konuşmayı belirle. Hislerini bir neden varsaymadan gözlemle.",
      "Paylaşmak istemediğin konularda sınır koymayı dene. Dinlenmeye ve sakin bir ortama zaman ayır.",
      "İstersen zararsız bir sembolik niyet pratiği seç. Kendini güvende hissetmiyorsan somut destek kaynaklarına yönel."
    ],
    "faqs": [
      [
        "Nazar arınması için özel bir ritüel gerekir mi?",
        "Hayır. Kısa bir niyet, sakin bir mola veya kişisel sınırlarını gözden geçirmek de kullanılabilir. Tehlikeli maddelere ya da uygulamalara ihtiyaç yoktur."
      ],
      [
        "Sürekli yorgunluk nazardan mı kaynaklanır?",
        "Bunu nazara bağlamak güvenilir değildir. Süren veya ağırlaşan yorgunluk için bir sağlık uzmanına danışmak önemlidir."
      ]
    ],
    "related": [
      "/enerji-temizligi",
      "/ruhsal-arinma",
      "/ruhsal-denge"
    ]
  },
  {
    "slug": "disil-eril-enerji",
    "title": "Dişil ve eril enerji dengesi",
    "accent": "Alma ve verme biçimlerini keşfet.",
    "description": "Dişil ve eril enerji kavramlarının spiritüel anlamını, denge temasını ve günlük yaşamda sınırlarla ilişkisini incele.",
    "image": "/energy/disil-eril-enerji-dengeleme.webp.jpeg",
    "introTitle": "Dişil ve eril enerji ne demek?",
    "intro": [
      "Bazı spiritüel yaklaşımlarda dişil enerji alıcılık ve sezgi, eril enerji ise eylem ve yapı ile sembolize edilir. Bu kavramlar cinsiyetin veya kişiliğin değişmez özelliklerini tanımlamaz.",
      "Denge üzerine düşünürken ne zaman dinlenmeye ve dinlemeye, ne zaman karar verip harekete geçmeye ihtiyaç duyduğunu gözlemleyebilirsin. İlişkiler, iş ve kişisel hedefler bu gözlem için farklı alanlar sunar."
    ],
    "guideTitle": "Dengeyi günlük yaşamda gözlemle",
    "guide": [
      "Bir gün boyunca üstlendiğin işleri düşün. Sürekli yön vermek zorunda hissettiğin anlar var mı?",
      "Yardım kabul etmeyi ve ihtiyaçlarını ifade etmeyi değerlendir. Her iki yönde de kendi sınırlarını koruyabilirsin.",
      "Bir alanda küçük bir değişiklik seç. Örneğin bir görevi paylaşmak veya ertelediğin bir kararı netleştirmek."
    ],
    "faqs": [
      [
        "Dişil ve eril enerji yalnızca kadın ve erkeklerle mi ilgilidir?",
        "Bu rehberde kavramlar sembolik eğilimleri anlatır. Her insan farklı zamanlarda hem alıcılık hem eylem yönünü deneyimleyebilir."
      ],
      [
        "Enerji dengesi ölçülebilir mi?",
        "Buradaki kullanım spiritüel bir benzetmedir. Klinik bir ölçüm veya bilimsel kişilik sınıflaması olarak sunulmaz."
      ]
    ],
    "related": [
      "/ruhsal-denge",
      "/cakralar",
      "/spirituel-danismanlik"
    ]
  },
  {
    "slug": "ruhsal-denge",
    "title": "Ruhsal denge nasıl desteklenir?",
    "accent": "Günlük ritmine dikkat et.",
    "description": "Ruhsal denge, içsel farkındalık, dinlenme ve kişisel sınırlar için uygulanabilir günlük gözlem önerilerini keşfet.",
    "image": "/images/page-heroes/ruhsal-arinma.webp",
    "introTitle": "Ruhsal denge ne anlama gelir?",
    "intro": [
      "Ruhsal denge, zorlayıcı duyguların hiç yaşanmaması anlamına gelmez. Günlük ihtiyaçlarını, değerlerini ve sınırlarını fark ederek sana uygun bir ritim oluşturma niyetini anlatabilir.",
      "Uyku düzeni, sosyal destek, dinlenme ve günlük sorumluluklar bu ritmi etkiler. Spiritüel pratikleri tercih ediyorsan bunları yaşamının koşullarına göre küçük ve esnek adımlarla deneyebilirsin."
    ],
    "guideTitle": "Kısa bir günlük denge kontrolü",
    "guide": [
      "Sabah bedenini ve ruh hâlini gözlemle. Enerjin düşükse günün planında dinlenmeye yer aç.",
      "Gün içinde bir sınırını belirle. Her isteğe yetişmek yerine önceliklerini açıkça ifade et.",
      "Akşam neyin iyi geldiğini not et. Birkaç gün sonra tekrar eden ihtiyaçlarını gözden geçir."
    ],
    "faqs": [
      [
        "Ruhsal denge için meditasyon şart mı?",
        "Hayır. Sessiz bir mola, günlük tutmak veya yürüyüş de kendini gözlemlemene yardımcı olabilir. Sana uygun olanı seçebilirsin."
      ],
      [
        "Dengesizlik hissi uzun sürerse ne yapmalıyım?",
        "Günlük yaşamını etkileyen yoğun veya süren sıkıntılar için bir sağlık uzmanından destek almak önemlidir."
      ]
    ],
    "related": [
      "/ruhsal-arinma",
      "/disil-eril-enerji",
      "/cakralar"
    ]
  }
];
