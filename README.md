# SceneFlow AI

**Less filler. More story.**

![Status](https://img.shields.io/badge/status-early_development-orange)
![Open Source Goal](https://img.shields.io/badge/goal-open_source-blue)
![Platform](https://img.shields.io/badge/target-Chrome%20%7C%20Edge-blue)

[English](#english) · [Türkçe](#türkçe)

## English

### What is SceneFlow AI?

SceneFlow AI is an open-source browser extension project designed to make watching videos more enjoyable by intelligently skipping or shortening unnecessarily long scenes while preserving the story.

Our initial focus is Turkish TV series on YouTube. In the future, we aim to support other compatible video platforms.

### Project status

SceneFlow AI is currently in early development. The features below are planned, not implemented or benchmarked. There is no verified working release yet.

### Planned features

- AI-assisted scene importance detection using audio, visual cues and available subtitles.
- Automatic skipping or acceleration of repetitive and unnecessarily prolonged scenes.
- Preservation of important dialogue, emotional moments and plot developments.
- Adjustable skipping intensity: gentle, balanced and aggressive.
- Undo skipped scenes and disable automation at any time.
- Transparent explanations of skipping decisions.
- Lightweight, local-first processing and optional caching.
- Support for Turkish-language content first.

### Our principles

- **Open source:** Anyone should be able to inspect, improve and contribute to the code.
- **Transparency:** Document model behavior, limitations, dependencies and data flows.
- **Privacy:** No hidden tracking or sale of viewing history. Any optional remote processing must be disclosed and opt-in.
- **Performance:** Minimize CPU, GPU and memory usage; publish measured results when available.
- **User control:** The viewer always has the final say.
- **Honesty:** Never claim capabilities or performance that have not been verified.
- **Community:** Welcome constructive contributions from everyone.

### Proposed architecture

```text
Video player
    |
    v
Available subtitles / audio / visual samples
    |
    v
Scene analysis and importance scoring
    |
    v
User preferences + confidence checks
    |
    v
Play normally / accelerate / skip
```

The initial extension will target Chrome and Edge using Manifest V3 and JavaScript or TypeScript. Lightweight scene detection, speech analysis and local AI inference will be evaluated later. Future-scene analysis depends on permitted access to video data; uncertain scenes should be preserved rather than skipped.

### Roadmap

- [x] Define project name and vision.
- [ ] Finalize open-source license.
- [ ] Build the basic browser extension.
- [ ] Detect and control the YouTube video player.
- [ ] Implement manual and automatic timestamp-based skipping.
- [ ] Develop lightweight scene analysis.
- [ ] Evaluate Turkish-language story preservation.
- [ ] Add adjustable intensity and undo controls.
- [ ] Measure resource usage and skipping accuracy.
- [ ] Publish the first tested release.
- [ ] Explore additional compatible platforms.

### Installation

No verified installable release is available yet. Installation and development instructions will be added once the first prototype is ready.

### Copyright and platform compatibility

SceneFlow AI is intended to control playback of content that users are authorized to access. It is not a video downloader, redistribution service or DRM circumvention tool. The project aims to avoid storing or distributing copyrighted video and audio. Platform terms, applicable copyright law and technical restrictions must be respected. Being a browser extension does not automatically exempt the project from these requirements.

### Contributing

Contributions are welcome: code, documentation, accessibility, translations, performance testing, bug reports and ideas. Once the repository is ready, use GitHub Issues to discuss changes and pull requests to submit improvements. Please use authorized or openly licensed media for testing.

### License

GNU GPL v3 is the proposed license. The final license must be confirmed by the project owner and included in a LICENSE file before distribution under that license. Third-party dependencies and models retain their respective licenses.

### Disclaimer

AI can make mistakes and skip meaningful scenes. SceneFlow AI aims to reduce unnecessary viewing time, not guarantee perfect understanding of a story. Users should always be able to override its decisions.

---

## Türkçe

### SceneFlow AI nedir?

SceneFlow AI, hikâyenin bütünlüğünü koruyarak gereksiz yere uzatılmış sahneleri akıllı biçimde atlamayı veya kısaltmayı hedefleyen açık kaynaklı bir tarayıcı eklentisi projesidir.

İlk hedefimiz YouTube üzerindeki Türk dizileridir. Gelecekte diğer uyumlu video platformlarını da desteklemeyi amaçlıyoruz.

### Proje durumu

Proje henüz erken geliştirme aşamasındadır. Aşağıdaki özellikler planlanmaktadır; henüz uygulanmış veya performans testleriyle doğrulanmış değildir. Doğrulanmış çalışan bir sürüm bulunmamaktadır.

### Planlanan özellikler

- Ses, görüntü ve mevcut altyazılar üzerinden yapay zekâ destekli sahne analizi.
- Gereksiz uzun sahnelerin ve tekrarların otomatik atlanması veya hızlandırılması.
- Önemli diyalogların, duygusal anların ve hikâyeyi etkileyen olayların korunması.
- Hafif, dengeli ve agresif izleme modları.
- Atlanan sahneye geri dönme ve otomasyonu kapatma.
- Sahne atlama kararlarının şeffaf biçimde açıklanması.
- Düşük kaynak tüketimi, öncelikle yerel analiz ve isteğe bağlı önbellekleme.
- Öncelikli Türkçe içerik desteği.

### Temel değerlerimiz

- **Açık kaynak:** Herkes kodu inceleyebilmeli, geliştirebilmeli ve katkıda bulunabilmeli.
- **Şeffaflık:** Modellerin çalışma biçimi, sınırlamaları, bağımlılıkları ve veri akışları belgelenmeli.
- **Gizlilik:** Gizli takip ve izleme geçmişinin satılması yok. İsteğe bağlı uzak sunucu işlemleri açıkça belirtilmeli ve kullanıcı onayına bağlı olmalı.
- **Performans:** CPU, GPU ve RAM kullanımı düşük tutulmalı; ölçüm sonuçları yayımlanmalı.
- **Kullanıcı kontrolü:** Son karar her zaman izleyiciye ait olmalı.
- **Dürüstlük:** Doğrulanmamış özellikler ve performans iddiaları sunulmamalı.
- **Topluluk:** Herkesin yapıcı katkısına açık olunmalı.

### Teknik yaklaşım

İlk sürüm Chrome ve Edge için Manifest V3 ve JavaScript veya TypeScript kullanılarak geliştirilecektir. Daha sonra hafif sahne algılama, konuşma analizi ve yerel yapay zekâ teknolojileri değerlendirilecektir. İlerideki sahnelerin analizi, video verisine izinli erişime bağlıdır. Yapay zekânın emin olmadığı sahneler korunmalıdır.

### Yol haritası

- [x] Proje ismini ve vizyonunu belirle.
- [ ] Açık kaynak lisansını kesinleştir.
- [ ] Tarayıcı eklentisinin temelini oluştur.
- [ ] YouTube oynatıcısını algıla ve kontrol et.
- [ ] Zaman aralığına dayalı manuel ve otomatik sahne atlama geliştir.
- [ ] Hafif yapay zekâ analiz motorunu geliştir.
- [ ] Türkçe hikâye bütünlüğünü test et.
- [ ] İzleme modlarını ve geri alma özelliğini ekle.
- [ ] Kaynak tüketimini ve sahne atlama doğruluğunu ölç.
- [ ] İlk test edilmiş sürümü yayımla.
- [ ] Diğer uyumlu platformları değerlendir.

### Kurulum

Henüz doğrulanmış kurulabilir bir sürüm bulunmamaktadır. İlk prototip hazır olduğunda kurulum ve geliştirme talimatları eklenecektir.

### Telif hakları ve platform uyumluluğu

SceneFlow AI, kullanıcıların erişim yetkisine sahip olduğu içeriklerin oynatılmasını kontrol etmeyi amaçlar. Video indirme, yeniden dağıtım veya DRM korumasını aşma aracı değildir. Telifli video ve seslerin saklanması ve dağıtılmasından kaçınılması hedeflenir. Platformların kullanım koşullarına, yürürlükteki telif mevzuatına ve teknik sınırlamalara uyulmalıdır. Tarayıcı eklentisi olmak bu yükümlülükleri ortadan kaldırmaz.

### Katkıda bulunma

Kod, dokümantasyon, erişilebilirlik, çeviri, performans testleri, hata bildirimleri ve yeni fikirlerle katkıda bulunabilirsiniz. Depo hazır olduğunda GitHub Issues üzerinden önerilerinizi paylaşabilir, pull request ile geliştirmelerinizi gönderebilirsiniz. Testlerde izinli veya açık lisanslı medya kullanın.

### Lisans

Önerilen lisans GNU GPL v3'tür. Bu lisans altında dağıtım yapılmadan önce proje sahibi tarafından onaylanmalı ve LICENSE dosyası eklenmelidir. Üçüncü taraf bağımlılıkları ve modeller kendi lisanslarına tabidir.

### Sorumluluk bildirimi

Yapay zekâ hata yapabilir ve önemli sahneleri atlayabilir. SceneFlow AI gereksiz izleme süresini azaltmayı hedefler; hikâyenin kusursuz biçimde anlaşılacağını garanti etmez. Kullanıcı her zaman otomatik kararlara müdahale edebilmelidir.

---

**Built for people. Improved by everyone.**

**İnsanlar için geliştirildi. Herkesin katkısıyla gelişir.**
