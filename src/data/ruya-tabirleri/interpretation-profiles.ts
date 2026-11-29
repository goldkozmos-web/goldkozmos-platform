import type { DreamVariation } from './types';

type InterpretationProfile = { symbols: string; meaning: string; details: DreamVariation[] };

// Themes expand the existing symbol-specific reading; scenes are conditional,
// rather than claims that every dream contained the same events.
export const interpretationProfiles: Record<string, InterpretationProfile> = {
  authority: {
    symbols: 'Asker|Üniforma|Jandarma|Polis|Hükümdar|Çoban|Şoför|Usta|Adliye|Avukat|Jüri',
    meaning: 'Bu sembolün spiritüel ekseni, iradenin bir düzen içinde yer bulmasıdır. Korunmak ile yönetilmek, görev üstlenmek ile kendi yönünü kaybetmek arasındaki sınır öne çıkar. Otorite figürünün tavrı yorumu belirler: sakin ve adil bir duruş, sağlam bir dayanakla; baskıcı bir görünüm ise kişisel alanın daralmasıyla ilişkilendirilir. Ünvan veya görünüşten çok, sahnede gücün nasıl kullanıldığı önem taşır. Bir görevin bitmesi, eski bir sorumluluk döneminin kapanışı; görevin yeni başlaması ise daha ciddi bir eşiğe giriş olarak okunur.',
    details: [
      {heading:'Otoritenin koruyucu görünmesi',body:'Rüyada düzenin güven vermesi, dağınık bir dönemin ardından toparlanma ve yönün belirginleşmesi anlamına gelir. Koruyan figürle aynı yolda yürümek, kişisel irade ile üstlenilen sorumluluğun birbirine karşı çıkmadığı bir birlikteliği simgeler.'},
      {heading:'Emir, engel veya baskı içeren bir sahne',body:'Sürekli emir verilmesi ya da yolun kesilmesi, seçme özgürlüğünün daraldığı bir geçişi anlatır. Emirden çıkıp açık bir alana varmak ise ruhsal okumada başkasının çizdiği sınırdan ayrılarak kendi yönüne kavuşma temasını taşır.'},
    ],
  },
  kinship: {
    symbols:'Aile|Anne|Baba|Abla|Ağabey|Amca|Anneanne|Dede|Kardeş|Akraba|Arkadaş|Komşu|Misafir|Çocuk|Bebek|Bebeği Kaybetmek|Bebek emzirmek|Doğum|Hamilelik|Beşik|Çocukluk evi',
    meaning:'Yakınlık figürleri spiritüel yorumda köklerle, aidiyetle ve hayatın nesilden nesile taşınan sürekliliğiyle ilişkilidir. Rüyadaki kişiyle kurulan mesafe, bağın hangi yönünün görünür olduğunu anlatır. İçten bir karşılaşma, birlik ve kabul temasını; arada duvar veya kapanmış bir kapı bulunması ise bağın henüz tamamlanmamış tarafını öne çıkarır. Aynı evde buluşmak ortak geçmişi, farklı yollara ayrılmak ise kişisel yolculukların birbirinden ayrışmasını simgeler. Bu sahnede aile, yalnızca kişilerden oluşmaz; köklere ait sözleri, rolleri ve hatıraları da taşır.',
    details:[
      {heading:'Yakınlaşma ve bir araya gelme',body:'Sıcak bir buluşma, ait olunan yerle yeniden temas etmeyi ve dağılmış bağların aynı sahnede birleşmesini anlatır. Bir sofranın veya evin paylaşılması, yalnızlıktan ortak bir alana geçişi; sessizce yan yana durmak ise söz gerektirmeyen bir yakınlığı simgeler.'},
      {heading:'Uzaklık, arama veya ayrı düşme',body:'Birini aramak, o kişinin temsil ettiği yakınlığa ulaşma temasını taşır. Aradığını bulmak, rüyanın içinde kopuk kalan bağın yeniden görünür olmasıdır. Uzakta kalan figür ise geçmişle bugün arasında henüz kapanmamış bir mesafeyi anlatır.'},
    ],
  },
  romance: {
    symbols:'Sevgili|Eski Sevgiliyi|Ayrılık|Evlilik|Nikâh|Nişan|Alyans|Yüzük|Öpüşmek|Gelin|Gelinlik|Düğün|Aldatılmak|Aldatmak|Zorla evlenmek|Özür dilemek',
    meaning:'Bu rüyanın spiritüel arka planında iki ayrı yolun birleşmesi, birbirinden ayrılması veya bir bağın biçim değiştirmesi bulunur. Yakınlık sahneleri, hem biriyle kurulan ilişkiyi hem de kişinin sevgiyle kurduğu içsel bağı temsil eder. Sevinçli bir birliktelik, gönüllü kabul ve karşılıklılık anlamı taşır. Zorlanarak sürdürülen temas ise istek ile bağlılık arasındaki uyumsuzluğu anlatır. Bir yüzüğün, sözün ya da ortak mekânın öne çıkması bağın görünür şeklini; konuşmanın ve bakışın tonu ise o şeklin içindeki yakınlığı gösterir.',
    details:[
      {heading:'Karşılıklı yakınlık ve uyum',body:'İki kişinin isteyerek birbirine yaklaşması, bağın karşılıklı tarafını ve ayrı dünyalar arasında kurulan köprüyü simgeler. Aydınlık bir yerde buluşmak açıklığı, aynı yöne yürümek ise ortak bir niyetin rüya içindeki görünümünü anlatır.'},
      {heading:'Mesafe, suskunluk veya ayrılma',body:'Araya giren yol, kapı ya da sessizlik; bağın değişen sınırlarını temsil eder. Ayrılık sahnesindeki ferahlık, tamamlanan bir dönemi; bitmeyen arayış ise duygusal olarak henüz kapanmamış bir bağlantıyı öne çıkarır.'},
    ],
  },
  communication: {
    symbols:'Ağız|Dil|Telefon|Telefonun Kırılması|Mektup|Zarf|Gazete|Radyo|Bilgisayar|Mikrofon|Korna|Zil|Çan|Sesinin Çıkmaması|İmza|Kalem|Defter|Kitap|Fotoğraf|Resim yapmak',
    meaning:'Söz, yazı ve haberleşme araçları; içte kalan bir anlamın dışarıya ulaşmasını simgeler. Rüyadaki iletişim açık olduğunda karşılaşma ve anlaşılma teması belirginleşir. Mesajın kaybolması, sesin duyulmaması veya aracın bozulması ise iki taraf arasındaki akışın kesintisini anlatır. Gönderilen ile alınan şey arasındaki fark da önemlidir: beklenen bir sözü duymak tamamlanmayı, anlaşılmaz bir içerikle karşılaşmak ise henüz çözülememiş bir anlamı temsil eder. Eski bir yazının yeniden görünmesi, geçmişten kalan bir sözün bugünle bağlantı kurmasıdır.',
    details:[
      {heading:'Sözün veya mesajın yerine ulaşması',body:'Mesajın okunması, sesin karşılık bulması ya da bir yazının tamamlanması; içte taşınan anlamın görünür hale gelmesini anlatır. Rüyadaki açıklık, dağınık parçaların anlaşılır bir bütün oluşturmasıyla ve iki taraf arasında bağlantı kurulmasıyla ilişkilidir.'},
      {heading:'Kesilen veya anlaşılmayan iletişim',body:'Silinen yazı, kırık ekran veya boğuk ses; bağlantının biçim değiştirdiğini simgeler. Bu sahnede mesele yalnızca söylenmeyen söz değildir; bir anlamın eski biçimiyle taşınamaması da görünür olur. Yeni bir kanalın açılması, farklı bir temas yolunu temsil eder.'},
    ],
  },
  travel: {
    symbols:'Araba|Araba kullanmak|Araba kaybetmek|Gemi|Jet|Bisiklet|Motor|Otobüs|Uçak|Uçağı Kaçırmak|Tren|Vapur|Taksi|Helikopter|Kamyon|Traktör|Gondol|Sandal|Yelken|Bilet|Pasaport|Valiz|Çanta|İstasyon|Liman|Yol|Cadde|Köprü|Köprüden geçmek|Tünel|Harita|Kaybolmak|Koşmak|Yüzmek|Uçmak|Zıplamak',
    meaning:'Yolculuk imgeleri, bir yaşam düzeninden diğerine geçişi ve yön değiştiren bir akışı temsil eder. Rüyadaki hareketin hızı, geçişin nasıl yaşandığını anlatır: düzenli ilerleyiş bir sürecin kendi ritmini bulmasını, sürekli duraklamak ise ara aşamaların henüz tamamlanmadığını gösterir. Yolun kime ait olduğu da farklı bir anlam taşır. Bir aracı yönetmek kişisel iradeyi, yolcu olmak ise ortak bir akışın içinde bulunmayı simgeler. Varış noktası belirginse arayışın yönü açıktır; bilinmeyen bir yere gitmek yeni bir deneyimin eşiğini anlatır.',
    details:[
      {heading:'İlerlemek ve varış noktasına ulaşmak',body:'Yolun açılması ya da bir yere varmak, rüyanın içinde geçişin tamamlanmasını temsil eder. Tanıdık bir yere ulaşmak geçmişle yeniden temas anlamına gelirken, yeni bir yere varmak daha önce yaşanmamış bir dönemin başlangıcını anlatır.'},
      {heading:'Yolun kesilmesi veya yönün değişmesi',body:'Kaçırılan araç, kapalı yol ve değişen güzergâh; beklenen ilerleyişin başka bir biçim almasını simgeler. Aynı yerde dönüp durmak tamamlanmamış bir aşamayı, yeni bir yol bulmak ise tek bir seçeneğe bağlı kalmayan hareket alanını gösterir.'},
    ],
  },
  threshold: {
    symbols:'Kapı|Anahtar|Anahtar kaybetmek|Asansör|Asansörde Mahsur Kalmak|Merdiven|Pencere|Balkon|İnşaat|Bina|Gökdelen|Zirve|Dağ|Ufuk',
    meaning:'Eşik ve yükseklik imgeleri spiritüel yorumda, henüz tamamlanmamış bir geçişin iki tarafını bir araya getirir. Bir taraf tanıdık olanı, diğer taraf ise yeni bir deneyimi temsil eder. Açıklık, yükselme ve geniş bir manzara; arayışın daha görünür hale gelmesini anlatır. Kapalı bir geçit veya yarım kalmış bir yapı ise yeni düzenin henüz bütünleşmediği bir aşamayı simgeler. Eşiğin aşılması yalnızca yer değiştirmek değildir; eski bir bakışın geride kalması ve başka bir anlam katmanının açılmasıdır.',
    details:[
      {heading:'Açılan geçit ve genişleyen manzara',body:'Bir kapının açılması, yüksek bir noktaya çıkmak veya ufku görmek; daha önce örtülü kalan bir yolun belirginleşmesini anlatır. Ferah bir yere geçmek, rüyanın dilinde sıkışıklıktan açıklığa ve bekleyişten harekete geçiştir.'},
      {heading:'Kapalı veya yarım kalmış geçiş',body:'Geçidin açılmaması ve yolun yarıda kalması, iki dönem arasında bulunan bir eşiği temsil eder. Rüyada başka bir girişin belirmesi farklı bir olanak anlamına gelir; aynı yerde kalmak ise sürecin hâlâ geçiş katmanında bulunduğunu anlatır.'},
    ],
  },
  home: {
    symbols:'Ev|Oda|Dolap|Masa|Sandalye|Yatak|Çatı|Duvar|Halı|Saray|Raf|Perde|Cam|Cam kırılması|Avize|Lamba|Buzdolabı|Fırın|Ocak|Soba|Şömine|Ev taşımak|Eşya taşımak|Otel|Çadır|Ahır|Baston|Şemsiye',
    meaning:'Ev ve yaşam alanına ait imgeler, içsel dünyanın sınırlarını ve içinde yerleşilmiş düzeni temsil eder. Odaların birbirine bağlanması, hayatın farklı parçalarının aynı bütün içinde yer bulmasını anlatır. Bir alanın ferahlaması, sadeleşen bir dönemle; daralması ise eski düzenin taşıyamadığı yoğunlukla ilişkilendirilir. Rüyadaki eşyanın yalnızca görünüşü değil, işlevi de anlam taşır: dayanak olan şeyler güveni, örten şeyler mahremiyeti, depolayan şeyler ise biriktirilmiş deneyimleri simgeler. Yeni bir alanın görünmesi, içsel yaşamda açılan başka bir katmandır.',
    details:[
      {heading:'Düzenli ve ferah bir alan',body:'Aydınlık, sağlam ve yerli yerinde görünen bir mekân; parçaların bir araya gelmesini ve ait olunan yerde rahatça durabilmeyi simgeler. Kullanılmayan bir yerin yeniden açılması, geçmişte kapalı kalan bir alanın yaşama katılması anlamını taşır.'},
      {heading:'Daralan veya değişen yaşam alanı',body:'Yıkık, dağınık ya da tanınmaz hale gelen bir alan, yerleşmiş düzenin dönüşen tarafını anlatır. Eşyaların yer değiştirmesi rollerin yeniden dağılmasını; boşalan oda ise bir dönemin ardından kalan alanı ve yeni bir düzenin henüz kurulmamış olmasını simgeler.'},
    ],
  },
  water: {
    symbols:'Su|Su içmek|Nehir|Akarsu|Irmak|Göl|Şelale|Havuz|Çeşme|Kanal|Baraj|Yağmur|Büyük dalga|Sel|Boğulmak|Evi Su Basması|Buz|Kar|Islanmak|Nehirden geçmek|Deniz kabuğu|Kuyu|Yosun',
    meaning:'Suyun spiritüel dili akış, arınma ve bir biçimden diğerine geçiş üzerinden açılır. Berraklık, içinde bulunulan sürecin anlaşılır yönünü; bulanıklık ise henüz ayrışmamış duyguları ve birbirine karışan bağları anlatır. Akıntının yavaşlaması dinlenme ve durulmayı, yükselmesi ise taşınan yoğunluğun artmasını temsil eder. Su bir kabın veya kıyının içinde kaldığında sınırları olan bir akış söz konusudur. Taşma sahnesinde ise bu sınır değişir ve eski alanın yetmediği bir dönem görünür hale gelir.',
    details:[
      {heading:'Berraklık ve sakin akış',body:'Temiz suyun rahatça ilerlemesi, arınmanın ve duygusal akışın açık yönünü simgeler. Suyun içinde yönünü bulmak, değişen koşullarla temasın sürmesini anlatır. Kıyıya ulaşmak ise akışın ardından yeniden sağlam bir zemine kavuşma temasını taşır.'},
      {heading:'Bulanıklık, taşma veya güçlü akıntı',body:'Suyun karışması ve sınırını aşması, birbiriyle iç içe geçmiş duyguların yoğunluğunu anlatır. Akıntının içinden çıkmak veya suyun durulması, bu yoğunluğun dağılmasını simgeler. Rüyadaki yükselen ve çekilen su, sürecin farklı evrelerini görünür kılar.'},
    ],
  },
  fire: {
    symbols:'Ateş|Yangın|Çakmak|Kibrit|Mum|Mum yakmak|Elektrik|Şimşek|Patlama|Duman|Gök gürültüsü|Hortum|Fırtına|Çığ|Deprem',
    meaning:'Güçlü doğa ve enerji imgeleri, spiritüel okumada durağan olanın hareketlenmesini ve eski biçimin dönüşmesini anlatır. Bu güç çevresini aydınlatıyorsa farkındalık ve canlılık, çevresini kaplıyorsa yoğun bir değişim teması öne çıkar. Bir kıvılcım başlangıcı, giderek büyüyen hareket ise bir sürecin yayılmasını simgeler. Işığın, ısının veya sarsıntının ardından kalan manzara rüyanın ikinci katmanıdır: durulmuş bir ortam tamamlanan dönüşümü; devam eden hareket ise henüz biçimini bulmayan bir geçişi temsil eder.',
    details:[
      {heading:'Gücün aydınlatıcı ve canlı görünmesi',body:'Işığın yolu göstermesi veya güçlü hareketin ardından ferahlık gelmesi, dönüşümün açığa çıkaran tarafını anlatır. Karanlıkta beliren tek bir ışık ise dağınık bir sahnenin içinde belirginleşen bir merkez ve başlangıç noktasıdır.'},
      {heading:'Yoğunluğun büyümesi ve ardından durulması',body:'Sahnenin kontrolden çıkacak kadar büyümesi, eski sınırların değiştiği bir eşiği simgeler. Sonrasında sessizliğin gelmesi, dağılmış parçaların başka bir düzene geçişidir. Geriye kalan sağlam şeyler, değişimin içinde süren dayanakları temsil eder.'},
    ],
  },
  air: {
    symbols:'Rüzgâr|Bulut|Balon|Uçurtma|Uçurtmak|Uçmak|Yelken|Yıldız|Ay|Ay tutulması|Güneş|Işık|Karanlık|Gölge|Gökkuşağı|Şafak|Akşam|Alacakaranlık',
    meaning:'Gökyüzü ve ışıkla ilgili imgeler, bakışın genişlemesi ve görünmeyenin görünür hale gelmesiyle ilişkilendirilir. Aynı manzaranın aydınlanması, anlamın belirginleşmesini; gölgelenmesi ise bir geçişin henüz tamamlanmamış yönünü anlatır. Yükselen hareket hafifleme ve genişleme, aşağıya doğru çekilen hareket ise köklere ve somut zemine dönüş temasını taşır. Ufkun açıklığı, rüyanın içindeki olanak alanını büyütür. Görüntünün kapanıp yeniden açılması ise kayboluş ile yeniden belirişin aynı döngüde yer aldığı bir sahnedir.',
    details:[
      {heading:'Açık gökyüzü ve belirgin ışık',body:'Işığın yayılması, aranan anlamın daha geniş bir çerçevede görünmesini simgeler. Tek bir noktada toplanan parlaklık odağı; bütün manzarayı kaplayan aydınlık ise geçişin birden fazla yaşam alanına yayılan tarafını anlatır.'},
      {heading:'Gölge, kapanma ve yeniden beliriş',body:'Işığın bir süre örtülmesi, görünür olanla gizli kalan arasındaki geçiştir. Bulutun dağılması veya görüntünün yeniden ortaya çıkması, henüz adlandırılmamış bir şeyin belirginleşmesini simgeler. Gece ile gündüzün değişimi, tamamlanan ve başlayan dönemlerin yan yana gelişidir.'},
    ],
  },
  earth: {
    symbols:'Toprak|Taş|Kum|Kum saati|Çöl|Mağara|Vadi|Ada|Tarla|Bostan|Bahçe|Orman|Kaya|Dağ|Çapa|Gübre',
    meaning:'Toprak ve zemin imgeleri, spiritüel yorumda köklenmenin ve bir şeye kalıcı yer açmanın karşılığıdır. Sağlam zemin sürekliliği, kaygan veya değişen zemin ise geçiş içindeki dayanakları anlatır. Ekilen ve gelişen bir alan, görünmeyen emeğin zamanla biçim kazanmasını temsil eder. Çoraklık ya da boşluk, büyümenin henüz görünür olmadığı bir aşamadır. Derinlik, yüzeydeki görüntünün altında taşınan geçmişi; genişlik ise bu geçmişin içinde açılan yeni hareket alanını simgeler. Bu rüyada zaman genellikle ani sonuçtan çok olgunlaşma biçiminde görünür.',
    details:[
      {heading:'Sağlam zemin ve açık alan',body:'Yere rahatça basmak veya geniş bir alanda yönünü bulmak, köklerle hareket arasındaki uyumu anlatır. Toprağın canlı görünmesi, beslenen bir sürecin devamlılığını; üzerinde izler bulunması ise geçmişteki yolların bugünkü yönle bağlantısını simgeler.'},
      {heading:'Dar geçit, kuraklık veya değişen zemin',body:'Çatlak ve kaygan yüzeyler, dayanakların değişen yönünü görünür kılar. Derin bir yerden yüzeye çıkmak, kapalı kalan bir aşamanın açılmasıdır. Dar bir alanın genişlemesi ise rüyanın içinde yeni bir hareket olanağının belirmesi anlamını taşır.'},
    ],
  },
  plants: {
    symbols:'Ağaç|Fidan|Dal|Çiçek|Gül|Lale|Orkide|Papatya|Zambak|Zakkum|Palmiye|Lavanta|Zeytin ağacı|Nar ağacı|Hurmalı ağaç|Kuş yuvası|Diken|Isırgan|Buğday|Arpa|Üzüm bağı|Tohum',
    meaning:'Bitkinin spiritüel anlamı, görünmeyen kökten görünür biçime doğru gelişen yaşam döngüsünde bulunur. Kök sürekliliği, gövde dayanıklılığı, dal yönleri, çiçek ise açığa çıkan potansiyeli temsil eder. Rüyadaki canlılık bir sürecin beslenen tarafını; solma ve kuruma ise tamamlanan ya da canlılığını yitiren bir evreyi anlatır. Aynı bitkide tomurcukla kurumuş dalın yan yana durması, yeni başlangıçla eski bir dönemin kapanışının birlikte yaşanmasıdır. Mevsimin değişmesi de bu sembolde zamanın ve olgunlaşmanın farklı evrelerini gösterir.',
    details:[
      {heading:'Büyüme, açma ve meyve verme',body:'Yeni filiz veya açmış çiçek, saklı bir değerin biçim kazanmasını simgeler. Meyveyle dolu bir dal, tamamlanmış emeğin görünür karşılığıdır. Sağlam köklerin öne çıkması ise gelişmenin yalnızca dışarıda değil, ait olunan zeminde de sürdüğünü anlatır.'},
      {heading:'Solma, kırılma veya yeniden yeşerme',body:'Kuruyan bir bölüm, rüyanın dilinde artık sürmeyen bir evreyi temsil eder. Aynı yerden yeni bir sürgünün çıkması, kapanışın içinde beliren devamlılıktır. Kırık dal ile canlı kökün bir arada görünmesi, biçim değişirken yaşamın sürmesi temasını taşır.'},
    ],
  },
  food: {
    symbols:'Acıkmak|Ekmek|Armut|Armut toplamak|Elma|Limon|Nar|Portakal|Üzüm|Zeytin|Ceviz|Peynir|Şeker|Yemek|Çay|Kahve|Tuz|Bal|Çikolata|Un|Pirinç|Muz|Ananas|Ayva|Badem|Baharat|Baklava|Böğürtlen|Dondurma|Domates|Et|Fındık|Fıstık|Havuç|Ihlamur|Izgara|İğde|İncir|Kabak|Kavun|Kayısı|Kaymak|Kebap|Kek|Kestane|Kiraz|Limonata|Lokanta|Mantar|Marul|Nane|Nohut|Oklava|Oruç|Pastane|Patates|Reçel|Salatalık|Sarımsak|Sebze|Simit|Süt|Şeftali|Yoğurt|Zencefil|Ziyafet|Sofra|Tabak|Bardak|Şişe|Tencere|Züccaciye',
    meaning:'Beslenme ve sofra imgeleri, spiritüel okumada yaşamı besleyen karşılığı alma ve paylaşma temalarını taşır. Hazırlık, henüz görünür olmayan emeği; hazır bir sofra, bu emeğin ortak alana çıkmasını anlatır. Yiyeceğin tadı ve durumu da anlamı değiştirir: olgunluk tamamlanan süreci, hamlık henüz gelişmekte olan evreyi temsil eder. Payın bulunması ait olmayı, sofranın dışında kalmak ise bir bağda karşılık bulmayan tarafı simgeler. Saklanan, taşınan ve sunulan besin; aynı yaşam enerjisinin farklı kişiler ve alanlar arasında dolaşımıdır.',
    details:[
      {heading:'Hazırlama, paylaşma ve karşılık bulma',body:'Birlikte hazırlanan veya paylaşılan yiyecek, ayrı emeklerin ortak bir sonuca dönüşmesini simgeler. Tadı güzel ve yeterli bir sofra, doyum ve kabul temasını taşır. Sunulanı isteyerek almak, dışarıdan gelen karşılığa gönüllü bir yakınlaşmadır.'},
      {heading:'Eksik, bozulmuş veya ulaşılamayan yiyecek',body:'Bozulma, bekletilen bir şeyin eski biçimiyle besleyici olmaktan çıkmasını anlatır. Açlık sürerken sofraya ulaşamamak, aranan karşılık ile mevcut alan arasındaki mesafeyi simgeler. Ham meyve ve tamamlanmamış yemek ise olgunlaşma evresinin sürdüğü bir süreci gösterir.'},
    ],
  },
  valuables: {
    symbols:'Altın|Altın bilezik|İnci|Elmas|Zümrüt|Gümüş|Hazine|Define|Gerdanlık|Kolye|Bileklik|Madalyon|Hediye|Antika|Anıt|Heykel|Rozet|Emanet',
    meaning:'Değerli ve saklanan nesneler, ruhsal yorumda kişinin özündeki kıymetin görünür bir biçime bürünmesidir. Parlaklık dikkat çeken değeri, ağırlık ise bu değerin taşıdığı sorumluluğu anlatır. Bir şeyin bulunması daha önce gözden uzak kalan bir anlamın ortaya çıkmasıdır. Bir başkasından alınması bağ içindeki kabulü ve karşılığı öne çıkarır. Saklamak korunmayı, sergilemek görünürlüğü simgeler. Nesnenin eski ya da yeni oluşu da ayrı bir katman taşır: eskilik süreklilik ve mirası, yenilik ise ilk kez fark edilen bir değeri anlatır.',
    details:[
      {heading:'Değerli bir şeyi bulmak veya almak',body:'Bulunan nesne, saklı olanın açığa çıkması ve kıymetin fark edilir hale gelmesiyle yorumlanır. Hediye olarak gelmesi, bu anlamı bir ilişkiye bağlar. Sevinçle alınan hediye kabulü; taşımakta zorlanılan hediye ise görünür değerin beraberindeki yükü anlatır.'},
      {heading:'Kaybetmek, saklamak veya biçimin değişmesi',body:'Kaybolan nesne, değerle kurulan bağın geçici olarak görünmez hale gelmesini simgeler. Yeniden bulunması bu bağın rüya içinde kurulmasıdır. Parlaklığın azalması dış görünüş ile içte taşınan anlam arasındaki farkı; onarılması ise devam eden bir değerin yeni biçimini anlatır.'},
    ],
  },
  resources: {
    symbols:'Para|Banka|Borç|Cüzdan|Çuval|Sepet|Kutu|Poşet|Alışveriş|Vitrin|İş yeri|Eski İşyerini|Fabrika|İstifa etmek|İşten çıkarılmak|Hırsız|Hırsızlık yapmak|Zar',
    meaning:'Kaynak ve alışveriş sembolleri, spiritüel yorumda alma ile verme arasındaki dolaşıma karşılık gelir. Bir şeyin birikmesi, korunan emek ve zaman anlamı taşır. Dolaşıma girmesi ise bu değerin başka bir alana dönüşmesidir. Hesapların birbirini karşılaması, karşılıklılık ve tamamlanma temasını; eksik kalan işlem ise bağın henüz kapanmamış tarafını anlatır. Çokluk tek başına anlamı belirlemez: taşınabilen miktar yeterlilikle, ağırlaşan yük ise sahip olunan şeyin sorumluluğuyla ilişkilendirilir. Bu sembolde kıymet, yalnızca sayıda değil, neyin neyle değiştirildiğinde bulunur.',
    details:[
      {heading:'Karşılığını almak ve alışverişin tamamlanması',body:'Verilenle alınanın birbirini karşılaması, emek ile karşılık arasındaki bağın görünür hale gelmesidir. Tamamlanan bir ödeme veya işlem, rüyanın dilinde açık kalmış bir hesabın kapanmasını ve enerjinin başka bir alana geçmesini simgeler.'},
      {heading:'Eksiklik, kayıp veya ağırlaşan yük',body:'Kaybolan kaynak, korunmuş bir değere erişimin kesildiği sahneyi anlatır. Taşınamayan miktar, çokluğun yük haline gelen yönünü temsil eder. Boşalan bir kap ile yeniden dolan kap arasındaki değişim, alma ve bırakmanın aynı döngüde bulunmasıdır.'},
    ],
  },
  wildlife: {
    symbols:'Ahtapot|Akbaba|Akrep|Aslan|Ayı|Fil|Kartal|Kurt|Tavşan|Yarasa|Zebra|Zürafa|Ejderha|Tilki|Ceylan|Geyik|Jaguar|Kaplumbağa|Yengeç|Yılan ısırması|Köpek ısırması',
    meaning:'Hayvan imgesi, spiritüel yorumda söze dökülmeden hareket eden yaşam kuvvetini temsil eder. Hayvanın doğal tavrı bu kuvvetin yönünü belirler: yaklaşma temas kurmayı, geri çekilme mesafeyi, saldırı ise keskinleşmiş bir sınırı anlatır. Bir hayvanın sakin ama güçlü duruşu ile ürkek ve köşeye sıkışmış görünümü aynı anlamı taşımaz. Açık alandaki hareket özgürlüğü, kapalı yerdeki hareket ise sınırlandırılmış gücü öne çıkarır. Rüyadaki karşılaşma, kişinin bu kuvvetle yan yana mı yoksa karşı karşıya mı bulunduğunu görünür hale getirir.',
    details:[
      {heading:'Sakin karşılaşma ve aynı alanda bulunma',body:'Hayvanın sakince yaklaşması, yabancı görünen bir kuvvetle uyumlu temasın simgesidir. Birlikte ilerlemek, içgüdüsel hareketle kişisel yönün aynı çizgide bulunmasını anlatır. Hayvanın uzaktan izlenmesi ise bu güçle aradaki mesafenin korunduğu bir karşılaşmadır.'},
      {heading:'Kovalama, saldırı veya uzaklaşma',body:'Kovalama sahnesi, yaklaşan kuvvetle aradaki mesafenin hızla değişmesini anlatır. Saldırının durması sınırın yeniden oluşmasıdır. Hayvanın çekilip gitmesi ise karşılaşmanın kapanışını; kapalı bir yere sıkışması hareket edemeyen yaşam enerjisini temsil eder.'},
    ],
  },
  domestic: {
    symbols:'At|Arı|Böcek|Güvercin|Kelebek|Kuş|Ördek|Örümcek|Balık|Eşek|Horoz|Koyun|Ölü balık|Yumurta|Yunus|Akvaryum|Alabalık|Balık tutmak|At nalı|Civciv|Çekirge|Fare|Kafes|Karınca|Papağan|Serçe|Sivrisinek|Tavuk|Olta',
    meaning:'Canlılarla kurulan temas, spiritüel rüya dilinde yaşamın ritmine katılma ve bu ritimle aradaki bağ üzerinden okunur. Hareket, ses ve çoğalma canlanmayı; sessizlik veya hareketsizlik ise aynı enerjinin geri çekilmiş tarafını anlatır. Bir canlıyı beslemek yaşamın sürmesine katılmayı, serbest bırakmak ise kontrol ile özgürlük arasındaki değişimi simgeler. Canlının tek başına veya bir topluluk içinde görünmesi, kişisel yol ile ortak hareket arasındaki farkı belirginleştirir. Yaşadığı ortamla uyumu, rüyadaki canlılığın ne kadar rahat aktığını gösterir.',
    details:[
      {heading:'Canlının doğal ortamında hareket etmesi',body:'Suda yüzen, açık alanda gezen ya da gökyüzünde uçan bir canlı, kendi alanında süren hareketin simgesidir. Düzenli ve rahat hareket, yaşam enerjisinin kesilmeden akmasını anlatır. Topluluk halinde görünmek ise aynı ritimde buluşan birden fazla bağa işaret eder.'},
      {heading:'Kapalı alan, uzaklaşma veya hareketsizlik',body:'Doğal hareketin kesilmesi, bir bağın ya da yaşam ritminin sınırlandığı tarafı gösterir. Açılan kafes veya yeniden başlayan hareket serbestleşmeyi temsil eder. Canlının uzaklaşması ise aynı alanda kalmanın sona erdiği, bağın başka bir biçime geçtiği sahnedir.'},
    ],
  },
  sacred: {
    symbols:'Abdest almak|Cami|Hoca|Kâbe|Hac|İbadet|Cuma namazı|Dua etmek|Ezan|Minare|Peygamber|Tesbih|Oruç',
    meaning:'İbadet ve kutsal mekân imgeleri, spiritüel yorumda dağınık olanın bir merkez etrafında toplanmasını anlatır. Suyun, sessizliğin ve ortak ritmin öne çıkması; arınma, aidiyet ve içsel bütünlük temalarını birleştirir. Mekâna varmak, aranan manevi alana temas etmek anlamını taşır. İçeriyle dışarı arasındaki kapı, katılım ile mesafe arasındaki geçiştir. Kalabalıkla birlikte bulunmak ortak bir bağa, yalnız bir ibadet sahnesi ise kişisel ve sessiz bir yakınlığa karşılık gelir. Rüyadaki huzur, bu merkeze yerleşmenin duygusal tonudur.',
    details:[
      {heading:'Huzurlu ibadet ve açık mekân',body:'Sakin bir ortamda gerçekleşen ibadet, yönün tek bir merkezde toplanmasını ve içsel dağınıklığın durulmasını simgeler. Ortak bir ritme katılmak aidiyeti; açık kapıdan içeri girmek ise manevi yakınlığın görünür hale gelmesini anlatır.'},
      {heading:'Ulaşamamak veya yarım kalan hazırlık',body:'Mekâna varamamak veya hazırlığın tamamlanmaması, aranan manevi alan ile mevcut durum arasındaki mesafeyi gösterir. Sonradan açılan yol bu mesafenin azalmasıdır. Bekleyiş içinde duyulan ses, henüz ulaşılmayan merkezle süren bağı temsil eder.'},
    ],
  },
  body: {
    symbols:'El|Ayak|Ağız|Göz|Gözlük|Saç|Saç kesmek|Saç dökülmesi|Saç örmek|Kan|Bayılmak|Kusmak|Akciğer|Boyun|Burun|Dil|Kol|Kalp|Öksürmek|Çıplak olmak|Düşmek|Uyumak|Yastık|Yorgan|Battaniye',
    meaning:'Bedenle ilgili imgeler, ruhsal deneyimin görünür bir biçim kazanmasıdır. El temas ve alışverişi, ayak zeminle ilişkiyi, bakış ise görünür olanın nasıl algılandığını temsil eder. Bu nedenle bedendeki bir değişim, kişinin dünyayla kurduğu temasın bir yönünün dönüşmesi olarak okunur. Hafiflik ve rahat hareket akışı, ağırlık ve hareket kısıtlılığı ise o akıştaki daralmayı anlatır. Görünüşün değişmesi kimliğin dışarıda taşıdığı biçime; örtünmek ve açılmak ise mahremiyetle görünürlük arasındaki sınıra karşılık gelir.',
    details:[
      {heading:'Rahat hareket ve temas',body:'Rüyada bedenin rahatça hareket etmesi, içsel akışın dış dünyayla temas edebildiği bir sahnedir. Bir şeyi tutmak, taşımak veya bırakmak; bağ kurma biçiminin farklı yönlerini anlatır. Hafifleme, eski bir yükle aradaki mesafenin açılması olarak yorumlanır.'},
      {heading:'Değişim, örtünme veya hareketin daralması',body:'Bedenin alışılmadık görünmesi, tanıdık bir kimliğin başka bir biçime geçtiğini simgeler. Hareketin durması, temasın bir noktada kesilmesini anlatır. Yeniden hareket etmek ise rüyanın içinde daralan alanın açılması ve ilişkinin başka bir biçimde sürmesidir.'},
    ],
  },
  clothing: {
    symbols:'Elbise|Ayakkabı|Çorap|Başörtüsü|Ceket|Çizme|Eldiven|Gömlek|Hırka|Kemer|Mendil|Pelerin|Şal|Terlik|Yüksük|Şemsiye|Çamaşır|Ütü',
    meaning:'Giyim ve örtünme imgeleri, kişinin dünyaya hangi biçimde göründüğünü ve hangi alanını kendine sakladığını anlatır. Üzerine tam oturan bir giysi, içsel durumla dışarıda taşınan rolün uyumudur. Dar veya ağır giysi ise biçimin kişiye yetmediği bir eşiği temsil eder. Yeni bir giysiye geçmek, başka bir role giriş; eski bir giysiyi çıkarmak ise artık taşınmayan bir kimlik parçasının geride kalmasıdır. Renkler ifadenin duygusal tonunu, kumaşın durumu ise bu görünüşün ne kadar rahat taşındığını belirginleştirir.',
    details:[
      {heading:'Uygun, temiz veya yeni bir giysi',body:'Kişiye uyan bir giysi, dış görünüş ile içsel duruşun aynı çizgide buluşmasını simgeler. Yeni bir parça eklenmesi, kimliğe katılan yeni bir rolü anlatır. Temizlik ve özen, bu rolün rahatça ve açık bir biçimde taşındığı yönünü öne çıkarır.'},
      {heading:'Dar, kayıp veya değişen giysi',body:'Daralan giysi, eski biçimin hareketi sınırladığı bir dönemi temsil eder. Bir parçanın kaybolması dışarıya gösterilen kimliğin eksilen yönüdür. Başka bir giysinin bulunması ise görünürlüğün yeni bir biçime kavuşması olarak yorumlanır.'},
    ],
  },
  craft: {
    symbols:'İğne|İp|Dikiş|Örgü|Dantel|Demir|Çekiç|Çivi|Kiremit|Makas|Jilet|Bıçak|Boya|Sabun|Süpürge|Banyo|Tuvalet|Ev temizlemek|Bulaşık yıkamak|Çöp|Çamaşır|Fırın|Çapa|Vinç|İtfaiye',
    meaning:'Yapma, onarma ve temizleme imgelerinde spiritüel tema, dağılmış parçaların başka bir düzene kavuşmasıdır. Birleştiren araçlar bağ kurmayı, kesen araçlar ayrışmayı, temizleyen araçlar ise geride kalan izlerin çözülmesini simgeler. İşin tamamlanması, geçişin görünür bir biçim kazanmasıdır. Yarım kalan çalışma ise eski ile yeni düzenin bir arada bulunduğu bir evreyi anlatır. Kullanılan aracın işe yaraması, niyetle hareket arasındaki uyumu; kırılması veya kaybolması ise bu bağlantının henüz kurulamadığı tarafı öne çıkarır.',
    details:[
      {heading:'Onarımın veya temizliğin tamamlanması',body:'Dağınık bir şeyin toparlanması, parçalara ayrılmış anlamların yeniden bütünleşmesini temsil eder. Temizlenen yüzeyin görünmesi, eski izlerin altında kalan alanın açılmasıdır. Bitmiş bir iş, rüyanın içinde bir evrenin kapanıp başka bir düzene yer açması anlamını taşır.'},
      {heading:'Kopma, eksik araç veya yarım kalan iş',body:'Bağın kopması ayrışmayı; aracın eksikliği ise birleştirme sürecinin tamamlanmamış tarafını anlatır. Aynı yerin tekrar bozulması, rüyanın merkezindeki düğümün henüz çözülmediği bir sahnedir. Yeni bir parçanın eklenmesi ise bütünün biçim değiştirmesidir.'},
    ],
  },
  music: {
    symbols:'Davul|Akordeon|Gitar|Keman|Piyano|Saz|Zurna|Tiyatro|Futbol|Alkış|Bayram|Davet|Ziyaret|Ziyafet|Kalabalık|Bayrak|Tiyatro',
    meaning:'Ses, ritim ve topluluk imgeleri, farklı kişilerin aynı alanda nasıl buluştuğunu anlatır. Uyumlu bir ritim, ayrı hareketlerin ortak bir akışta yer bulmasıdır. Gürültü veya kesilen ses ise bu birlikteliğin uyuşmayan tarafını gösterir. Bir sahnenin içinde olmak katılımı, dışarıdan izlemek ise aynı alanla arada bulunan mesafeyi temsil eder. Kutlama, tamamlanan bir dönemin görünür karşılığıdır; karşılığını bulmayan bir gösteri ise görünür olma ile gerçekten duyulma arasındaki farkı öne çıkarır.',
    details:[
      {heading:'Uyumlu ses ve birlikte hareket',body:'Aynı ritimde buluşan kişiler, ayrı parçaların ortak bir bütün oluşturmasını simgeler. Sesin net duyulması, ifadenin karşılık bulduğunu anlatır. Bir gösterinin tamamlanması veya kutlamanın başlaması, bir sürecin ortak alanda görünür hale gelmesidir.'},
      {heading:'Kesilen ritim veya topluluğun dışında kalmak',body:'Sesin bozulması, ortak akışın bir noktada kesildiği sahneyi temsil eder. Kalabalığın dışında kalmak, aidiyet ile kişisel mesafe arasındaki sınırı anlatır. Yeniden başlayan ritim ise dağılmış hareketlerin başka bir düzende buluşmasıdır.'},
    ],
  },
  learning: {
    symbols:'Okul|Ders|Sınav|Sınava Geç Kalmak|Öğretmen|Üniversite|Karne|Okul çantası|Dürbün|Unutmak|Saat|Takvim|Zaman yolculuğu',
    meaning:'Öğrenme ve zaman imgeleri, ruhsal yolculukta bir aşamanın olgunlaşmasını ve yeni bir eşiğe hazırlanmasını anlatır. Sınanmak, yalnızca dışarıdan değerlendirilmek değildir; kişinin taşıdığı bilgi ile yaşadığı deneyimin aynı sahnede karşılaşmasıdır. Tamamlanan bir ders, kazanılmış bir anlamı; bitmeyen sınav ise henüz kapanmamış bir aşamayı temsil eder. Geçmişe dönmek eski bir deneyimin başka bir açıdan görünmesidir. Zamanın hızlanması veya yavaşlaması ise olay sırasından çok, geçişin nasıl hissedildiğini anlatır.',
    details:[
      {heading:'Bir aşamayı tamamlamak ve karşılık almak',body:'Dersin, sınavın veya belirli bir sürenin tamamlanması; dağınık deneyimin bir bütün halinde görünmesini simgeler. Sonucun açıklanması rüyadaki belirsizliği bitirir. Yeni bir sınıfa veya döneme geçmek, aynı yolculuğun başka bir katmanına giriş anlamını taşır.'},
      {heading:'Yetişememek veya aranan bilgiyi bulamamak',body:'Geç kalmak, içsel ritim ile dışarıdaki takvimin uyuşmadığı sahneyi temsil eder. Hatırlanamayan cevap, henüz görünür hale gelmemiş bir anlamdır. Yolun veya cevabın sonradan belirmesi ise bekleyen aşamanın rüyanın içinde çözülmeye başlamasıdır.'},
    ],
  },
  care: {
    symbols:'Doktor|Hastane|Eczane|Ambulans|Can simidi|Baston|Yastık|Yorgan|Battaniye|Bebek emzirmek|Akciğer|Kalp',
    meaning:'Bakım ve destek imgeleri, dağılmış gücün yeniden bir araya gelmesi ve korunmuş bir alanda durulmasıyla ilişkilendirilir. Yardımın görünür olması, yalnız taşınan bir süreçte başka bir bağın devreye girmesidir. Bekleme alanı henüz tamamlanmamış geçişi, dinlenme alanı ise bu geçişin durulmuş tarafını anlatır. Kullanılan araç veya bulunan kişi bir dayanak simgesidir. Yakın ve ulaşılabilir destek, akışın yeniden kurulmasını; aradaki uzaklık ise bu bağın henüz kurulmamış tarafını temsil eder.',
    details:[
      {heading:'Desteğin gelmesi ve güvenli alana varmak',body:'Yardımla bir yere ulaşmak, tek bir kuvvetin taşıyamadığı bir geçişin ortak bağla sürmesini anlatır. Güvenli ve sakin bir alan, rüyanın yoğunluğunun durulduğu noktadır. Birinin yanında beklemesi ise sonuca ulaşmadan da süren eşliğin sembolüdür.'},
      {heading:'Beklemek veya desteğe ulaşamamak',body:'Bir kapının açılmasını beklemek ya da yardımın uzakta kalması, henüz karşılık bulmamış bir bağlantıyı simgeler. Sonradan beliren yol veya kişi, bu bağlantının görünür hale gelmesidir. Sahnenin yavaşlığı geçişin aceleyle değil, aşamalarla ilerleyen tarafını anlatır.'},
    ],
  },
  closure: {
    symbols:'Cenaze|Mezar|Mezarlık|Tabut|Ölüm|Ölmüş Birini|Eski İşyerini|Ölü balık|Ayrılık',
    meaning:'Kapanış imgeleri spiritüel yorumda, bir biçimin sona ermesiyle geride kalan bağın nasıl varlığını sürdürdüğünü anlatır. Sessizlik, tamamlanan dönemin ardından oluşan boşluğu; hatırlanan kişi veya yer ise o dönemin bugüne taşınan izini temsil eder. Uğurlama sahnesi, aynı biçimde sürmeyen bir bağın başka bir yere yerleşmesidir. Eski bir yerin yeniden açılması, bitmiş bir dönemin anlamının yeniden görünür hale gelmesini simgeler. Aydınlık ve ferahlık, kapanışın durulmuş tarafını; ağır ve karanlık ortam ise bu ayrışmanın henüz tamamlanmamış yönünü öne çıkarır.',
    details:[
      {heading:'Uğurlama ve sakin bir karşılaşma',body:'Sessiz ve huzurlu bir vedalaşma, geçmişin rüya içinde yerini bulmasını simgeler. Bir figürün uzaklaşıp gözden kaybolması bağın eski biçiminin kapanmasıdır. Geriye kalan hatıra veya eşya ise bu kapanışın içinde korunan anlamı temsil eder.'},
      {heading:'Geri dönmek veya aynı yerde kalmak',body:'Kapanmış bir yere tekrar gitmek, geçmişten kalan anlamın yeniden görünür hale gelmesidir. Çıkışı olmayan bir ortam, tamamlanmamış ayrışmayı anlatır. Yolun açılması veya mekândan ayrılmak ise bu dönemin rüyanın içinde başka bir yere yerleşmesini simgeler.'},
    ],
  },
  restriction: {
    symbols:'Cezaevi|Zindan|Zincir|Kafes|Kavga|Silah|Ateş etmek|Kaza|Cin|Zorla evlenmek|Düşmek',
    meaning:'Sınırlandırılma ve çatışma imgelerinde, yaşam alanının daralması ile serbestleşme arasındaki gerilim öne çıkar. Kapanan yol, bağlanan hareket veya karşı karşıya gelen figürler; aynı sahnede bir arada kalamayan güçleri temsil eder. Tehdit duygusu bu gerilimin yoğunluğunu, sakinleşme ise aradaki mesafenin yeniden kurulmasını anlatır. Spiritüel okumada sınır hem koruyucu hem de kısıtlayıcıdır: kapının içeriden açılması kişisel hareketi, dışarıdan açılması ise başka bir bağla gelen çıkışı simgeler. Çatışmanın bitmesi, rüyanın içinde yeni bir düzenin oluşmasıdır.',
    details:[
      {heading:'Kapanan alan ve hareketin durması',body:'Dar bir yerde kalmak ya da yolun kesilmesi, hareketin geçici olarak sınırlandığı bir eşiği anlatır. Rüyada görülen bağ, duvar veya engel bu sınırın biçimidir. Aynı yerde dolaşmak, ilerleme ile bekleyiş arasındaki gerilimi belirginleştirir.'},
      {heading:'Çözülme, çıkış veya çatışmanın sona ermesi',body:'Bir bağın çözülmesi ve kapının açılması, sınırlandırılmış hareketin yeniden alan bulmasıdır. Karşı karşıya gelenlerin ayrılması, aynı alanda çarpışan güçler arasında mesafe oluşmasını anlatır. Güvenli bir yere varmak ise rüyanın içindeki gerilimin durulduğu noktadır.'},
    ],
  },
  colors: {
    symbols:'Beyaz|Mavi|Kırmızı|Sarı|Siyah|Yeşil|Renkler',
    meaning:'Renk, spiritüel rüya dilinde bir nesnenin veya sahnenin duygusal tonunu görünür hale getirir. Aynı biçimin farklı renkte belirmesi, anlamın yön değiştirmesidir. Parlaklık dışarıya yayılan canlılığı, matlık ise geri çekilen ve içte kalan tarafı anlatır. Tek bir rengin bütün görüntüyü kaplaması, o temanın rüyanın merkezine yerleşmesidir. Renklerin birbirine karışması ise farklı duyguların henüz ayrışmadığı bir geçişi simgeler. Sonradan beliren yeni bir renk, aynı sahneye katılan başka bir anlam katmanını gösterir.',
    details:[
      {heading:'Rengin parlak ve belirgin olması',body:'Canlı renk, temsil ettiği temanın görünür ve güçlü biçimde öne çıkmasıdır. Bir nesnenin diğerlerinden daha parlak görünmesi odağı o nesneye taşır. Rengin çevreye yayılması ise kişisel bir anlamın daha geniş bir alana katılmasını anlatır.'},
      {heading:'Solma, koyulaşma veya renk değişimi',body:'Rengin azalması, bir temanın geri çekilen tarafını simgeler. Koyulaşma derinliği ve henüz açılmamış katmanları belirginleştirir. Başka bir renge dönüşmek ise aynı deneyimin farklı bir evreye geçmesi ve eski tonun yerini yenisine bırakmasıdır.'},
    ],
  },
  emotion: {
    symbols:'Üzüntü|Utanç|Gözyaşı|Ağlamak|Unutmak|Bayılmak|Acıkmak',
    meaning:'Duygunun kendisinin öne çıktığı rüyalarda spiritüel anlam, içte taşınan yoğunluğun görünür bir biçime kavuşmasıdır. Bir duygunun yükselmesi, uzun süre geri planda kalan bir bağın sahneye çıkmasıyla ilişkilendirilir. Ardından gelen hafiflik, bu yoğunluğun yer değiştirmesini anlatır. Rüyada duygunun bir kişiyle veya mekânla bağlantılı olması, anlamın hangi alanda toplandığını belirler. Sebebi görünmeyen güçlü his ise tek bir olaya değil, bir dönemin bütününe yayılan bir içsel geçişi temsil eder.',
    details:[
      {heading:'Duygunun yükselmesi ve dışa vurulması',body:'Güçlü bir hissin görünür hale gelmesi, içte kalan anlamın saklı olmaktan çıkmasıdır. Birinin buna eşlik etmesi, yalnız yaşanan deneyimin ortak bir alana taşınmasını anlatır. Sessiz bir ortam ise bu geçişin daha kişisel ve içsel yönünü simgeler.'},
      {heading:'Duygunun durulması ve ferahlık',body:'Yoğunluğun ardından gelen sakinlik, rüyanın içinde bir evrenin tamamlanmasıdır. Aydınlanan mekân veya yeniden başlayan hareket bu çözülmenin görünür karşılığıdır. His sürerken sahnenin değişmesi ise dönüşümün henüz devam eden tarafını anlatır.'},
    ],
  },
};
