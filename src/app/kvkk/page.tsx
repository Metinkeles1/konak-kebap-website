import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { SectionTitle } from '@/components/shared/section-title';
import { CookiePreferencesButton } from '@/components/shared/cookie-consent';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'KVKK ve Çerez Aydınlatma Metni',
  description: `${siteConfig.name} web sitesinde hangi kişisel verilerin, neden ve nasıl işlendiği ile KVKK kapsamındaki haklarınız.`,
  alternates: { canonical: '/kvkk' },
};

// Metin, sitenin gerçekte yaptığı işlemleri anlatır. Yeni bir ölçüm aracı, form veya
// üçüncü taraf eklenirse burayı da güncelle ve UPDATED_AT'i değiştir.
const UPDATED_AT = '18 Aralık 2026';

const activities = [
  {
    title: 'Rezervasyon ve iletişim formları',
    data: 'Ad soyad, telefon, rezervasyon bilgileri (tarih, saat, kişi sayısı) ve yazdığınız not veya mesaj.',
    purpose: 'Rezervasyonunuzu almak, sorunuzu yanıtlamak ve size geri dönmek.',
    method:
      'Formu doldurduğunuzda bilgiler sitemizde kaydedilmez; WhatsApp’ta size hazır bir mesaj olarak açılır. Mesajı siz gönderirseniz bize ulaşır.',
    basis:
      'Bir sözleşmenin kurulması veya ifası için gerekli olması (KVKK m. 5/2-c); genel sorularda meşru menfaatimiz (m. 5/2-f).',
    recipients: 'Mesajlaşma hizmetini sağlayan WhatsApp (Meta); sunucuları yurt dışında bulunabilir.',
  },
  {
    title: 'Telefon ve WhatsApp ile sipariş',
    data: 'Telefon numaranız, adınız, teslimat adresiniz ve sipariş içeriğiniz.',
    purpose: 'Siparişinizi hazırlamak ve teslim etmek.',
    method: 'Bizi aradığınızda veya yazdığınızda doğrudan sizden alınır.',
    basis: 'Bir sözleşmenin kurulması veya ifası için gerekli olması (KVKK m. 5/2-c).',
    recipients: 'WhatsApp’tan yazarsanız WhatsApp (Meta). Hukuken zorunlu hallerde yetkili kamu kurumları.',
  },
  {
    title: 'Sitenin çalışması ve çerezsiz ziyaret sayımı',
    data: 'IP adresi, ziyaret edilen sayfa, tarayıcı ve cihaz türü, yaklaşık konum (şehir) ve sayfa açılış hızı.',
    purpose: 'Siteyi size sunmak, güvenliğini sağlamak, toplam ziyaret sayısını ve site hızını görmek.',
    method: 'Siteyi açtığınızda otomatik olarak.',
    basis: 'İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatimiz (KVKK m. 5/2-f).',
    recipients: 'Sitemizin barındırma hizmetini sağlayan Vercel; sunucuları yurt dışında bulunabilir.',
  },
  {
    title: 'Google Analytics ile ölçüm (yalnızca kabul ederseniz)',
    data: 'Çerez kimliği, IP adresi, ziyaret edilen sayfalar, siteye nereden geldiğiniz, cihaz bilgisi, yaklaşık konum ve telefon, WhatsApp, yol tarifi, sipariş gibi düğmelere tıklamalarınız. Formlara yazdıklarınız gönderilmez.',
    purpose: 'Sitenin hangi bölümlerinin işe yaradığını ölçmek ve siteyi iyileştirmek. Reklam amacıyla kullanılmaz.',
    method: 'Onayınızdan sonra çerezler aracılığıyla otomatik olarak.',
    basis: 'Açık rızanız (KVKK m. 5/1).',
    recipients: 'Google; veriler yurt dışındaki sunucularda işlenir. Google Analytics kayıtları en fazla 14 ay saklanır.',
  },
  {
    title: 'Google Haritalar',
    data: 'IP adresi ve tarayıcı bilgileri; Google kendi çerezlerini kullanabilir.',
    purpose: 'Restoranın konumunu harita üzerinde göstermek.',
    method: 'Ana sayfa veya iletişim sayfasındaki harita görüntülendiğinde otomatik olarak Google’a bağlanılır.',
    basis: 'İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla meşru menfaatimiz (KVKK m. 5/2-f).',
    recipients: 'Google; sunucuları yurt dışında bulunabilir.',
  },
];

const cookies = [
  { name: '_ga', provider: 'Google Analytics', purpose: 'Ziyaretçileri birbirinden ayırt eder', duration: '2 yıl' },
  { name: '_ga_KM75F992CN', provider: 'Google Analytics', purpose: 'Oturum bilgisini korur', duration: '2 yıl' },
  {
    name: 'cerez-onayi',
    provider: siteConfig.shortName,
    purpose: 'Çerez tercihinizi hatırlar (tarayıcı deposu, çerez değildir)',
    duration: 'Siz silene kadar',
  },
];

const rights = [
  'Kişisel verilerinizin işlenip işlenmediğini öğrenme ve işlenmişse bilgi talep etme',
  'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme',
  'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme',
  'Eksik veya yanlış işlenmişse düzeltilmesini isteme',
  'Kanundaki şartlar çerçevesinde silinmesini veya yok edilmesini isteme',
  'Düzeltme, silme veya yok etme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme',
  'Yalnızca otomatik sistemlerle analiz edilmesi sonucu aleyhinize çıkan bir sonuca itiraz etme',
  'Kanuna aykırı işleme nedeniyle zarara uğrarsanız zararın giderilmesini talep etme',
];

const h2 = 'font-display text-2xl text-foreground mb-4';

export default function KvkkPage() {
  return (
    <>
      <section className="relative page-header px-4 md:px-8 bg-grain border-b border-border">
        <div className="mx-auto max-w-360">
          <Breadcrumbs items={[{ name: 'KVKK ve Çerezler', href: '/kvkk' }]} />
          <div className="mt-5 md:mt-8 text-center">
            <SectionTitle
              as="h1"
              kicker="Kişisel Veriler"
              title="KVKK ve Çerez Aydınlatma Metni"
              description={`Son güncelleme: ${UPDATED_AT}`}
            />
          </div>
        </div>
      </section>

      <section className="section-head px-4 md:px-8">
        <div className="mx-auto max-w-3xl space-y-12 leading-relaxed text-muted-foreground">
          <div>
            <h2 className={h2}>Veri sorumlusu</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu, {siteConfig.name}{' '}
              işletmesinin sahibi {siteConfig.legalOwner}&apos;tir (şahıs işletmesi). Bu metin, hangi verilerinizi neden işlediğimizi açıklar.
            </p>
            <p className="mt-3">
              Adres: {siteConfig.address.full}
              <br />
              E-posta:{' '}
              <a href={`mailto:${siteConfig.email}`} className="text-gold hover:underline break-all">
                {siteConfig.email}
              </a>
              <br />
              Telefon: {siteConfig.phoneDisplay}
            </p>
          </div>

          <div>
            <h2 className={h2}>Hangi verileri, neden işliyoruz?</h2>
            <div className="space-y-5">
              {activities.map((a) => (
                <div key={a.title} className="rounded-2xl border border-border bg-surface p-5 md:p-6">
                  <h3 className="font-display text-lg text-foreground mb-3">{a.title}</h3>
                  <dl className="space-y-2 text-sm">
                    {[
                      ['Veriler', a.data],
                      ['Amaç', a.purpose],
                      ['Toplama yöntemi', a.method],
                      ['Hukuki sebep', a.basis],
                      ['Aktarım', a.recipients],
                    ].map(([term, detail]) => (
                      <div key={term}>
                        <dt className="inline font-semibold text-foreground">{term}: </dt>
                        <dd className="inline">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className={h2}>Çerezler</h2>
            <p>
              Google Analytics çerezleri yalnızca siz kabul ederseniz kullanılır. Reddetmeniz sitenin çalışmasını
              etkilemez. Kararınızı istediğiniz zaman değiştirebilirsiniz; onayınızı geri aldığınızda bu çerezler
              silinir.
            </p>
            <ul className="mt-5 divide-y divide-border rounded-2xl border border-border bg-surface px-5 text-sm">
              {cookies.map((c) => (
                <li key={c.name} className="py-4">
                  <p className="font-semibold text-foreground break-all">{c.name}</p>
                  <p className="mt-1">{c.purpose}</p>
                  <p className="mt-1">
                    Sağlayıcı: {c.provider} · Süre: {c.duration}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <CookiePreferencesButton className="text-sm text-gold hover:underline" />
            </div>
          </div>

          <div>
            <h2 className={h2}>Haklarınız</h2>
            <p>KVKK’nın 11. maddesine göre şu haklara sahipsiniz:</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {rights.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p className="mt-4">
              Taleplerinizi yukarıdaki adrese yazılı olarak veya e-postayla iletebilirsiniz. Başvurunuzu en geç 30 gün
              içinde yanıtlarız. Yanıtımızı yeterli bulmazsanız Kişisel Verileri Koruma Kurulu’na şikâyette
              bulunabilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
