// Paket servis yapılan mahalleler (öne çıkanlar). Paket servis sayfası ve Google schema'sı buradan beslenir.
// Sancaktepe'nin diğer mahallelerine de servis var; yeni mahalle eklemek için buraya bir satır yaz.
const deliveryNeighborhoods = [
  'Safa',
  'Yenidoğan',
  'Mevlana',
  'Merve',
  'Akpınar',
  'Sarıgazi',
  'Atatürk',
] as const;

export const siteConfig = {
  // İşletme adı — TEK KAYNAK. Sitedeki tüm başlık, schema, footer, alt metinler buradan okur.
  // Tabela ve Google İşletme Profili ile birebir aynı tut.
  name: 'Konak Kebap Efendi Usta',
  shortName: 'Konak Kebap',
  // Vergi levhasındaki işletme sahibi (şahıs işletmesi). KVKK metninde veri sorumlusu olarak geçer.
  legalOwner: 'Efendi Keleş',
  description:
    "Sancaktepe Safa Mahallesi'nde, Yenidoğan'a komşu kebap adresi. Konak kebap, Adana dürüm, el açması lahmacun ve pide çeşitleri.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://konakkebap.com').replace(/\/+$/, ''),
  ogImage: '/opengraph-image',
  // Google Analytics 4 ölçüm kimliği (gizli değil). Yerel geliştirmede ölçüm kapalı.
  gaId: process.env.NODE_ENV === 'production' ? 'G-KM75F992CN' : '',
  // Google Places API çalışmazsa kullanılan yedek değer. Google'daki gerçek puanla birebir tut.
  rating: { value: 4.4, count: 84 },
  // Diğer platform puanları (sayfa içi sosyal kanıt; schema'ya değil). Yeni platform eklemek için buraya ekle.
  reviewPlatforms: [
    { name: 'Trendyol Yemek', value: 4.5, count: 100 },
  ],
  phone: '+905515322534',
  phoneDisplay: '0551 532 25 34',
  phoneSecondary: '+905365050161',
  phoneSecondaryDisplay: '0536 505 01 61',
  foundingDate: '2025-09-09',
  whatsapp: 'https://wa.me/905515322534',
  email: 'efendiustakonakkebap@gmail.com',
  address: {
    street: 'Safa Mah., Sancaktar Cd. No:2B',
    district: 'Sancaktepe',
    city: 'İstanbul',
    postalCode: '34791',
    country: 'TR',
    full: 'Safa Mah., Sancaktar Cd. No:2B, 34791 Sancaktepe / İstanbul',
    coordinates: { lat: 41.013094, lng: 29.243201 },
  },
  deliveryNeighborhoods,
  areaServed: ['Sancaktepe', ...deliveryNeighborhoods.map((m) => `${m} Mahallesi, Sancaktepe`)],
  paymentAccepted:
    'Nakit, Kredi Kartı, Banka Kartı, NFC mobil ödeme, Yemek Kartı (Edenred, Multinet, Sodexo, Pluxee, Setcard, Metropol)',
  mealCards: ['Edenred', 'Multinet', 'Sodexo', 'Pluxee', 'Setcard', 'Metropol'],
  hours: {
    display: 'Her gün açık',
    schedule: [
      { day: 'Pazartesi', dow: 'Monday', open: '10:00', close: '02:00' },
      { day: 'Salı', dow: 'Tuesday', open: '10:00', close: '01:00' },
      { day: 'Çarşamba', dow: 'Wednesday', open: '10:00', close: '01:00' },
      { day: 'Perşembe', dow: 'Thursday', open: '10:00', close: '01:00' },
      { day: 'Cuma', dow: 'Friday', open: '10:00', close: '01:00' },
      { day: 'Cumartesi', dow: 'Saturday', open: '10:00', close: '01:00' },
      { day: 'Pazar', dow: 'Sunday', open: '11:00', close: '02:00' },
    ],
  },
  social: {
    instagram: 'https://www.instagram.com/konakkebapefendiusta/',
    facebook: 'https://www.facebook.com/profile.php?id=61581258665612',
  },
  orderPlatforms: {
    yemeksepeti: 'https://www.yemeksepeti.com/restaurant/oa7z/efendi-usta-konak-kebap',
    trendyolYemek: 'https://tgoyemek.com/restoranlar/392244',
    migros: 'https://www.migros.com.tr/yemek/efendi-usta-konak-kebap-sancaktepe-safa-mah-st-30230',
    getirYemek: '',
  },
  maps: {
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3010.5558494081433!2d29.243200677245856!3d41.01309361912666!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cad1b6b23f5ce1%3A0xc1c4323d19eeebc0!2sKonak%20Kebap%20Efendi%20Usta!5e0!3m2!1str!2str!4v1779955907129!5m2!1str!2str',
    directUrl:
      'https://maps.google.com/?q=Konak+Kebap+Efendi+Usta+Sancaktepe',
    reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJ4Vw_srbRyhQRwOvuGT0yxME',
  },
  keywords: [
    'sancaktepe kebap',
    'yenidoğan lahmacun',
    'sancaktepe adana kebap',
    'sancaktepe pide',
    'konak kebap',
    'sancaktepe restoran',
    'sancaktepe paket servis',
    'sancaktepe yenidoğan kebap',
    'safa mahallesi kebap',
    'sarıgazi kebap',
    'sancaktepe kebap paket servis',
    'sancaktepe en iyi kebap',
    'sancaktepe aile salonu',
    'aile salonu olan kebapçı sancaktepe',
    'yenidoğan aileye uygun restoran',
    'sancaktepe çocuklu gidilecek mekan',
  ],
} as const;

export type SiteConfig = typeof siteConfig;
