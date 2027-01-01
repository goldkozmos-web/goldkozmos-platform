export const ARCHETYPES = [
  {
    id: "masum",
    name: "Masum",
    traits: "Güven, sadelik, umut.",
    strength: "Temiz niyet ve yenilenme kapasitesi.",
    shadow: "Naiflik, sınır koymakta zorlanma.",
    needs: "Güvenli alan ve dürüst bilgi.",
    relations: "Yeni deneyimlere açık ve güvenle yaklaşır; sınırlarını hatırlamak ona iyi gelir.",
    growth: "Gerçeği görmek masumiyeti bozmaz; olgunlaştırır.",
  },
  {
    id: "kasesif",
    name: "Kaşif",
    traits: "Özgürlük, merak, hareket.",
    strength: "Yeni yollar açmak.",
    shadow: "Köklenememek, kaçış.",
    needs: "Nefes ve seçim hakkı.",
    relations: "Yeni ortamlarda alan ve hareket özgürlüğü arar.",
    growth: "Kalmak da bir keşiftir.",
  },
  {
    id: "bilge",
    name: "Bilge",
    traits: "Anlama, mesafe, netlik.",
    strength: "Örüntüyü görmek.",
    shadow: "Hayatı analizde dondurmak.",
    needs: "Sessizlik ve doğru soru.",
    relations: "Kararlarını anlamlandırmak için gözlem ve düşünmeye zaman ayırır.",
    growth: "Bilgiyi bedende kullan.",
  },
  {
    id: "kahraman",
    name: "Kahraman",
    traits: "Cesaret, hedef, irade.",
    strength: "Zor olanı üstlenmek.",
    shadow: "Savaşmadan duramamak.",
    needs: "Anlamlı bir meydan okuma.",
    relations: "Zor görevleri üstlenir; yükünü paylaşmayı hatırlaması yararlı olabilir.",
    growth: "Zafer değil, ölçü.",
  },
  {
    id: "asi",
    name: "Asi",
    traits: "Özgünlük, kopuş, doğruluk.",
    strength: "Sahte düzeni bozmak.",
    shadow: "Karşıtlık için karşıtlık.",
    needs: "Özgür ifade.",
    relations: "Kendi değerleriyle uyuşmayan kuralları sorgular.",
    growth: "Yıkmak kadar kurmak.",
  },
  {
    id: "sihirbaz",
    name: "Sihirbaz",
    traits: "Dönüşüm, vizyon, etki.",
    strength: "Olasılığı görünür kılmak.",
    shadow: "Manipülasyon veya abartı.",
    needs: "Anlamlı bir sahne, dürüst niyet.",
    relations: "Niyetleri ve yeni olasılıkları görünür kılmaya eğilimlidir.",
    growth: "Küçük gerçek değişim.",
  },
  {
    id: "siradan",
    name: "Sıradan İnsan",
    traits: "Aidiyet, eşitlik, paylaşım.",
    strength: "Yanında durmak.",
    shadow: "Kendini silmek.",
    needs: "Topluluk ve sıradan ritüel.",
    relations: "Topluluk içinde eşitlik ve aidiyete önem verir.",
    growth: "Aidiyet, kendini iptal etmez.",
  },
  {
    id: "asik",
    name: "Bağ Kurucu",
    traits: "Bağ, güzellik, seçim.",
    strength: "Yakınlık ve zevk.",
    shadow: "Onay ve kaybetme korkusu.",
    needs: "Anlamlı bağlar ve değerleriyle uyum.",
    relations: "İnsanlarla ve değer verdiği uğraşlarla derin bağ kurar.",
    growth: "Bağ kurarken kendi ihtiyaçlarına da yer aç.",
  },
  {
    id: "soytari",
    name: "Soytarı",
    traits: "Oyun, esneklik, an.",
    strength: "Ağırlığı çözmek.",
    shadow: "Ciddiyeti kaçırmak.",
    needs: "Nefes ve mizah.",
    relations: "Mizahla gerginliği hafifletir; gerektiğinde ciddiyete de alan açabilir.",
    growth: "Oyun, sorumluluğu silmez.",
  },
  {
    id: "bakici",
    name: "Bakıcı",
    traits: "Şefkat, bakım, koruma.",
    strength: "Başkasını tutmak.",
    shadow: "Tükenmek, kurtarıcılık.",
    needs: "Karşılıklı bakım.",
    relations: "Başkalarının ihtiyaçlarını gözetir; kendi ihtiyaçlarını da önemseyebilir.",
    growth: "Kendine de bak.",
  },
  {
    id: "yaratici",
    name: "Yaratıcı",
    traits: "İfade, biçim, yenilik.",
    strength: "Yoktan form çıkarmak.",
    shadow: "Hiç bitmeyen taslak.",
    needs: "Zaman ve malzemeye dokunmak.",
    relations: "Fikirleri somut bir ifadeye dönüştürmekten beslenir.",
    growth: "Bitirmek de yaratımdır.",
  },
  {
    id: "hukumdar",
    name: "Hükümdar",
    traits: "Sorumluluk, düzen, yetki.",
    strength: "Alan tutmak.",
    shadow: "Kontrol ve katılık.",
    needs: "Net rol ve saygı.",
    relations: "Düzen ve sorumluluk üstlenir; esnekliğe de yer açabilir.",
    growth: "Güç, yumuşaklıkla durur.",
  },
] as const;

export type ArchetypeId = (typeof ARCHETYPES)[number]["id"];

export type ArchetypeQuestion = {
  id: string;
  text: string;
  options: { id: string; label: string; archetype: ArchetypeId }[];
};

export const ARCHETYPE_QUESTIONS: ArchetypeQuestion[] = [
  { id: "q1", text: "Zor bir gün geçirdiğinde ilk tepkin ne olur?", options: [
    { id: "a", label: "Güvendiğim bir ortamda sakinleşirim.", archetype: "masum" },
    { id: "b", label: "Ortam değiştirip hareket ederim.", archetype: "kasesif" },
    { id: "c", label: "Olanı anlamaya çalışırım.", archetype: "bilge" },
    { id: "d", label: "Hemen çözüm için harekete geçerim.", archetype: "kahraman" },
  ]},
  { id: "q2", text: "Yaşamında en çok neye ihtiyaç duyarsın?", options: [
    { id: "a", label: "Değer verdiğim şeylerle bağ kurmaya.", archetype: "asik" },
    { id: "b", label: "Alan ve özgürlüğe.", archetype: "kasesif" },
    { id: "c", label: "Karşılıklı desteğe.", archetype: "bakici" },
    { id: "d", label: "Net roller ve düzene.", archetype: "hukumdar" },
  ]},
  { id: "q3", text: "Önemli bir karar verirken hangisi ağır basar?", options: [
    { id: "a", label: "Cesaretle doğru olanı yapmak.", archetype: "kahraman" },
    { id: "b", label: "Yeni olasılıkları görmek.", archetype: "sihirbaz" },
    { id: "c", label: "Herkesi gözetmek.", archetype: "siradan" },
    { id: "d", label: "Sonuçları tartmak.", archetype: "bilge" },
  ]},
  { id: "q4", text: "Sınır koyman gerektiğinde nasıl davranırsın?", options: [
    { id: "a", label: "Geç kalana kadar idare ederim.", archetype: "bakici" },
    { id: "b", label: "Sınırımı açıkça söylerim.", archetype: "hukumdar" },
    { id: "c", label: "Kalıplaşmış beklentiyi reddederim.", archetype: "asi" },
    { id: "d", label: "Mizahla ortamı yumuşatırım.", archetype: "soytari" },
  ]},
  { id: "q5", text: "Kendini ifade ederken sana en yakın yol hangisi?", options: [
    { id: "a", label: "Bir fikre biçim vermek.", archetype: "yaratici" },
    { id: "b", label: "Birine destek olmak.", archetype: "bakici" },
    { id: "c", label: "Düzen kurmak.", archetype: "hukumdar" },
    { id: "d", label: "Mizah ve oyunla anlatmak.", archetype: "soytari" },
  ]},
  { id: "q6", text: "Yeni bir işe veya deneyime başlarken nasıl ilerlersin?", options: [
    { id: "a", label: "Cesaretle başlarım.", archetype: "kahraman" },
    { id: "b", label: "Eski yöntemi sorgularım.", archetype: "asi" },
    { id: "c", label: "Güvenli bir yol seçerim.", archetype: "masum" },
    { id: "d", label: "Olasılıkları yeniden şekillendiririm.", archetype: "sihirbaz" },
  ]},
  { id: "q7", text: "Aidiyet senin için nasıl bir anlam taşır?", options: [
    { id: "a", label: "Bir topluluğun parçası olmak.", archetype: "siradan" },
    { id: "b", label: "Özgürlüğümü koruyarak katılmak.", archetype: "kasesif" },
    { id: "c", label: "Değer verdiğim insanlarla bağ kurmak.", archetype: "asik" },
    { id: "d", label: "Topluluğun düzenini üstlenmek.", archetype: "hukumdar" },
  ]},
  { id: "q8", text: "Özgürlük senin için neye benzer?", options: [
    { id: "a", label: "Yeni yerler ve deneyimler keşfetmek.", archetype: "kasesif" },
    { id: "b", label: "Kendi gerçeğimi söylemek.", archetype: "asi" },
    { id: "c", label: "Oyun ve esnekliğe alan açmak.", archetype: "soytari" },
    { id: "d", label: "Kendi üretim yolumu kurmak.", archetype: "yaratici" },
  ]},
  { id: "q9", text: "Ortak bir görevde sorumluluk nasıl alırsın?", options: [
    { id: "a", label: "Planı ve düzeni üstlenirim.", archetype: "hukumdar" },
    { id: "b", label: "Zor kısmı yapmaya girişirim.", archetype: "kahraman" },
    { id: "c", label: "İhtiyacı olanlara destek olurum.", archetype: "bakici" },
    { id: "d", label: "Önce durumu anlamaya çalışırım.", archetype: "bilge" },
  ]},
  { id: "q10", text: "Yeni bir yaklaşım karşısında ne yaparsın?", options: [
    { id: "a", label: "Hemen denerim.", archetype: "yaratici" },
    { id: "b", label: "Niyetimi belirleyip şekillendiririm.", archetype: "sihirbaz" },
    { id: "c", label: "Güvenli olup olmadığına bakarım.", archetype: "masum" },
    { id: "d", label: "Herkesin uyumunu gözetirim.", archetype: "siradan" },
  ]},
  { id: "q11", text: "Bir anlaşmazlıkta hangisi sana daha yakın?", options: [
    { id: "a", label: "Düşüncemi açıkça söylerim.", archetype: "asi" },
    { id: "b", label: "Ortamı yumuşatırım.", archetype: "soytari" },
    { id: "c", label: "Ortak bağı korumaya çalışırım.", archetype: "asik" },
    { id: "d", label: "Mesafe alıp düşünürüm.", archetype: "bilge" },
  ]},
  { id: "q12", text: "Günlük yaşamda kendini en çok hangi rolde bulursun?", options: [
    { id: "a", label: "Yeni yollar keşfederken.", archetype: "kasesif" },
    { id: "b", label: "Birine destek olurken.", archetype: "bakici" },
    { id: "c", label: "Bir şey üretirken.", archetype: "yaratici" },
    { id: "d", label: "Umutla ilerlerken.", archetype: "masum" },
  ]},
  { id: "q13", text: "Emeğinin görülmesini nasıl istersin?", options: [
    { id: "a", label: "Yaptığım şeyin anlamı fark edilsin.", archetype: "asik" },
    { id: "b", label: "Ürettiğim iş beğenilsin.", archetype: "yaratici" },
    { id: "c", label: "Yön verme becerim görülsün.", archetype: "hukumdar" },
    { id: "d", label: "Anlaşılmak için zamana ihtiyacım var.", archetype: "bilge" },
  ]},
  { id: "q14", text: "Bir isteğe hayır demen gerektiğinde ne hissedersin?", options: [
    { id: "a", label: "Karşımdaki üzülmesin isterim.", archetype: "bakici" },
    { id: "b", label: "Sınırımı rahatça söylerim.", archetype: "hukumdar" },
    { id: "c", label: "Uzaklaşıp alan açarım.", archetype: "kasesif" },
    { id: "d", label: "Mizahla ifade ederim.", archetype: "soytari" },
  ]},
  { id: "q15", text: "Bir deneyimin sana iyi geldiğini nasıl anlarsın?", options: [
    { id: "a", label: "Bir zorluğu aşarım.", archetype: "kahraman" },
    { id: "b", label: "Yeni bir bakış kazanırım.", archetype: "sihirbaz" },
    { id: "c", label: "Paylaşım ve aidiyet hissederim.", archetype: "siradan" },
    { id: "d", label: "Özgün kalabildiğimi görürüm.", archetype: "asi" },
  ]},
  { id: "q16", text: "Kendinden şüphe ettiğinde hangi tepkin öne çıkar?", options: [
    { id: "a", label: "Düzeni yeniden kurarım.", archetype: "hukumdar" },
    { id: "b", label: "Değer verdiğim şeylerle bağımı hatırlarım.", archetype: "asik" },
    { id: "c", label: "Biraz hafiflemeye çalışırım.", archetype: "soytari" },
    { id: "d", label: "Neye güvendiğimi gözden geçiririm.", archetype: "masum" },
  ]},
  { id: "q17", text: "Bir toplulukta doğal rolün hangisi?", options: [
    { id: "a", label: "Düzenleyici.", archetype: "hukumdar" },
    { id: "b", label: "Destek veren.", archetype: "bakici" },
    { id: "c", label: "Anlamı ve örüntüyü gören.", archetype: "bilge" },
    { id: "d", label: "Dönüşüme ilham veren.", archetype: "sihirbaz" },
  ]},
  { id: "q18", text: "Sıkışmış hissettiğinde ilk tepkin ne olur?", options: [
    { id: "a", label: "Yeni bir yol ararım.", archetype: "kasesif" },
    { id: "b", label: "Kısıtlayıcı kuralları sorgularım.", archetype: "asi" },
    { id: "c", label: "Daha çok çaba gösteririm.", archetype: "kahraman" },
    { id: "d", label: "Sessizce düşünüp araştırırım.", archetype: "bilge" },
  ]},
  { id: "q19", text: "Güzellik ve estetik sende neyi güçlendirir?", options: [
    { id: "a", label: "Değer verdiğim şeylerle bağı.", archetype: "asik" },
    { id: "b", label: "Üretme ve biçim verme isteğini.", archetype: "yaratici" },
    { id: "c", label: "Hayata hafifçe bakmayı.", archetype: "soytari" },
    { id: "d", label: "Umut ve güven duygusunu.", archetype: "masum" },
  ]},
  { id: "q20", text: "Değişim nasıl gerçekleşsin istersin?", options: [
    { id: "a", label: "Niyetle ve aşamalı olarak.", archetype: "sihirbaz" },
    { id: "b", label: "Dürüst ve köklü biçimde.", archetype: "asi" },
    { id: "c", label: "Birlikte ve dayanışmayla.", archetype: "siradan" },
    { id: "d", label: "Cesaretle adım atarak.", archetype: "kahraman" },
  ]},
  { id: "q21", text: "Zorlandığında kendine hangi sözü söylersin?", options: [
    { id: "a", label: "Bir adım daha at.", archetype: "kahraman" },
    { id: "b", label: "Önce anlamaya çalış.", archetype: "bilge" },
    { id: "c", label: "Kendine de destek ol.", archetype: "bakici" },
    { id: "d", label: "Başka bir yol dene.", archetype: "yaratici" },
  ]},
  { id: "q22", text: "Düşünce ve duygularını nasıl ifade edersin?", options: [
    { id: "a", label: "İlham verici bir şekilde.", archetype: "sihirbaz" },
    { id: "b", label: "Ortamı gözeterek.", archetype: "siradan" },
    { id: "c", label: "Açıkça yön vererek.", archetype: "hukumdar" },
    { id: "d", label: "Önce gözlemleyerek.", archetype: "kasesif" },
  ]},
  { id: "q23", text: "Bir planın bozulduğunda ilk yaklaşımın ne olur?", options: [
    { id: "a", label: "Bağlı olduğum amacı hatırlarım.", archetype: "asik" },
    { id: "b", label: "Etkilenen kişileri gözetirim.", archetype: "bakici" },
    { id: "c", label: "Duruma mizahla yaklaşırım.", archetype: "soytari" },
    { id: "d", label: "Eski kuralı sorgularım.", archetype: "asi" },
  ]},
  { id: "q24", text: "İdeal bir günün nasıl biter?", options: [
    { id: "a", label: "Bir şey üretmiş olarak.", archetype: "yaratici" },
    { id: "b", label: "Birine destek olmuş olarak.", archetype: "bakici" },
    { id: "c", label: "Özgür ve hafif hissederek.", archetype: "kasesif" },
    { id: "d", label: "Düzenimi kurmuş olarak.", archetype: "hukumdar" },
  ]},
];

export function scoreArchetypes(answers: Record<string, string>) {
  const tally: Record<string, number> = {};
  for (const question of ARCHETYPE_QUESTIONS) {
    const picked = question.options.find((item) => item.id === answers[question.id]);
    if (!picked) continue;
    tally[picked.archetype] = (tally[picked.archetype] ?? 0) + 1;
  }
  return [...ARCHETYPES]
    .map((item) => ({ ...item, score: tally[item.id] ?? 0 }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "tr"))
    .slice(0, 3);
}
