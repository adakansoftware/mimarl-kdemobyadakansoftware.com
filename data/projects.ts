export type Project = {
  slug: string
  title: string
  type: 'Konut' | 'Ticari' | 'Endüstriyel' | 'Yenileme'
  stage: 'Etüt' | 'Kazı ve temel' | 'Kaba yapı' | 'İnce işler' | 'Teslim'
  description: string
  drawing: 'plan' | 'facade' | 'section' | 'renewal'
  photos: string[]
  year: string
  area: string
  owner: string
  permit: string
}

export const projects: Project[] = [
  { slug: 'avlu-evi', title: 'Avlu Evi', type: 'Konut', stage: 'İnce işler', description: 'İç avlu etrafında kurgulanan müstakil konut. Sade yüzeyler ve kontrollü açıklıklarla gün ışığı iç mekânlara taşınır.', drawing: 'plan', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'egim-evi', title: 'Eğim Evi', type: 'Konut', stage: 'Kaba yapı', description: 'Eğimli araziye yerleşen konut, farklı kotlarla arazinin doğal yapısına uyum sağlar. Taş ve beton yüzeyler dengeli biçimde kullanılır.', drawing: 'section', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'terasli-ev', title: 'Teraslı Ev', type: 'Konut', stage: 'Etüt', description: 'Katlı yaşam kurgusuna sahip konut çalışması. Teraslar, cephe açıklıkları ve ortak yaşam alanları birlikte ele alınır.', drawing: 'facade', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'cadde-dukkani', title: 'Cadde Dükkanı', type: 'Ticari', stage: 'İnce işler', description: 'Cadde kotunda yer alan ticari birim. Geniş vitrin açıklığı ve dayanıklı cephe malzemeleriyle sade bir sokak ilişkisi kurar.', drawing: 'facade', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'islik-yapisi', title: 'İşlik Yapısı', type: 'Ticari', stage: 'Kazı ve temel', description: 'Esnek kullanıma açık çalışma yapısı. Servis alanları ve gün ışığı alan ortak hacimler yalın bir plan içinde çözülür.', drawing: 'plan', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'uretim-deposu', title: 'Üretim Deposu', type: 'Endüstriyel', stage: 'Kaba yapı', description: 'Geniş açıklıklı depo yapısı, iş akışına uygun iç dolaşım ve dayanıklı yapı bileşenleriyle tasarlanır. Çelik taşıyıcı sistem tercih edilir.', drawing: 'section', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'eski-ev-yenileme', title: 'Eski Ev Yenileme', type: 'Yenileme', stage: 'İnce işler', description: 'Mevcut konutun karakteristik öğeleri korunarak yenilenir. Yeni katmanlar, yapının özgün malzemeleriyle uyum içinde ele alınır.', drawing: 'renewal', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
  { slug: 'avlu-yapisi-restorasyon', title: 'Avlu Yapısı', type: 'Yenileme', stage: 'Teslim', description: 'Avlu çevresinde gelişen mevcut yapının iyileştirme çalışması. Korunacak ve yenilenecek bölümler ayrı ayrı değerlendirilir.', drawing: 'renewal', photos: [], year: '[yıl]', area: '[alan]', owner: '[yapı sahibi]', permit: '[ruhsat tarihi]' },
]
