"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Car, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="medium"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Anasayfa",
          id: "#home",
        },
        {
          name: "Araçlar",
          id: "#vehicles",
        },
        {
          name: "Hizmetler",
          id: "#services",
        },
        {
          name: "Hakkımızda",
          id: "#about",
        },
        {
          name: "SSS",
          id: "#faq",
        },
        {
          name: "İletişim",
          id: "#contact",
        },
      ]}
      brandName="PrimeGo"
      button={{
        text: "Hemen Kirala",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitTestimonial
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      imagePosition="right"
      title="Samsun'da Araç Kiralama Deneyiminizi Yükseltin"
      description="PrimeGo ile Samsun'da unutulmaz bir sürüş deneyimine hazır olun. Geniş araç filomuz, uygun fiyatlarımız ve üstün müşteri hizmetlerimizle her zaman yanınızdayız. Konforlu ve güvenli bir yolculuk için hemen rezervasyon yapın."
      testimonials={[
        {
          name: "Ayşe Yılmaz",
          handle: "@ayseyilmaz",
          testimonial: "PrimeGo sayesinde Samsun gezim harikaydı! Araçlar yeni ve çok temiz. Rezervasyon süreci de inanılmaz kolaydı. Kesinlikle tavsiye ederim.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-business-woman-standing-with-crossed-arms_23-2148095676.jpg",
        },
        {
          name: "Mehmet Demir",
          handle: "@mehmetdmr",
          testimonial: "İş seyahatim için PrimeGo'dan araç kiraladım. Hizmet kalitesi beklediğimin çok üzerindeydi. Çalışanlar çok ilgili ve yardımcı. Tekrar tercih edeceğim.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-stewardess-posing_23-2150197260.jpg",
        },
        {
          name: "Elif Kaya",
          handle: "@elifkaya",
          testimonial: "Samsun'a geldiğimde araç kiralama konusunda PrimeGo en iyi seçenek. Hem fiyatlar uygun hem de geniş araç yelpazeleri var. Çok memnun kaldım.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-asian-girl-showing-thumbs-up-looking-pleased-approve-smth-standing-white-background-copy-space_1258-98983.jpg",
        },
        {
          name: "Can Yaman",
          handle: "@canyaman",
          testimonial: "Uzun dönem kiralama için PrimeGo'yu tercih ettim ve hiç pişman olmadım. Bakımlı araçlar ve sorunsuz bir süreç. 5 yıldızı hak ediyorlar!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-surfer-snapback-looking-smiling-cheerfully-after-winning-sports-contest-surfers-holding-his-white-surfboard-his-arm_273609-1551.jpg",
        },
        {
          name: "Zeynep Arslan",
          handle: "@zeyneparslan",
          testimonial: "Tatilim için PrimeGo'dan kiraladığım araçla Samsun'u keşfettim. Araç teslimi ve iadesi çok hızlıydı. Müşteri hizmetleri de çok profesyonel.",
          rating: 5,
          imageSrc: "asset://testimonial",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-young-elegant-man-smiling_23-2148332976.jpg",
          alt: "Ayşe Yılmaz",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-young-female-dark-jacket-pink-background_179666-14555.jpg",
          alt: "Mehmet Demir",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-posing_23-2148506477.jpg",
          alt: "Elif Kaya",
        },
        {
          src: "http://img.b2bpic.net/free-photo/senior-man-checking-his-blood-pressure-while-lying-home-sofa_496169-1546.jpg",
          alt: "Can Yaman",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-smiley-drag-queen-indoors_23-2149556820.jpg",
          alt: "Zeynep Arslan",
        },
      ]}
      avatarText="5,01 müşteri yorumuna dayalı"
      imageSrc="http://img.b2bpic.net/free-photo/elegant-uber-driver-giving-taxi-ride_23-2149241747.jpg"
      imageAlt="Şık bir kiralık araba, PrimeGo hizmetlerini temsil ediyor."
      mediaAnimation="slide-up"
      fixedMediaHeight={true}
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Neden PrimeGo'yu Tercih Etmelisiniz?"
      metrics={[
        {
          icon: Award,
          label: "Yıl Tecrübe",
          value: "10+",
        },
        {
          icon: Star,
          label: "Mutlu Müşteri",
          value: "5000+",
        },
        {
          icon: Car,
          label: "Geniş Filo",
          value: "100+",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Kolay Rezervasyon Süreci",
          author: "Hızlı & Güvenli",
          description: "Kullanıcı dostu online platformumuz sayesinde sadece birkaç adımda hayalinizdeki aracı kiralayın.",
          tags: [
            "Online",
            "Hızlı",
            "Güvenli",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-young-man-holding-car-keys_23-2148332973.jpg",
          imageAlt: "Online rezervasyon arayüzü",
        },
        {
          id: "f2",
          title: "Geniş Araç Seçenekleri",
          author: "Her İhtiyaca Uygun",
          description: "Ekonomik modellerden lüks araçlara, SUV'lardan elektrikli araçlara kadar geniş filomuzdan dilediğinizi seçin.",
          tags: [
            "Ekonomik",
            "Lüks",
            "SUV",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-couple-sitting-car-s-trunk-with-copy-space_23-2148749190.jpg",
          imageAlt: "Geniş araç yelpazesi",
        },
        {
          id: "f3",
          title: "7/24 Yol Yardım Desteği",
          author: "Kesintisiz Destek",
          description: "Yolculuğunuz boyunca karşılaşabileceğiniz her türlü sorun için 7 gün 24 saat kesintisiz yol yardım desteği sağlıyoruz.",
          tags: [
            "Yardım",
            "Güvenlik",
            "Destek",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/people-driving-cars-city-street_23-2149092023.jpg",
          imageAlt: "Yol yardım hizmeti",
        },
        {
          id: "f4",
          title: "Esnek Kiralama Koşulları",
          author: "Size Özel Çözümler",
          description: "Günlük, haftalık veya aylık kiralama seçenekleriyle ihtiyaçlarınıza en uygun çözümleri sunuyoruz.",
          tags: [
            "Esnek",
            "Çözüm",
            "Konfor",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/view-small-four-wheeled-vehicle-mobility-fast-travel_23-2151016464.jpg",
          imageAlt: "Esnek kiralama koşulları",
        },
      ]}
      title="Hizmetlerimizle Fark Yaratıyoruz"
      description="PrimeGo, Samsun'da araç kiralama deneyiminizi mükemmelleştirmek için özel olarak tasarlanmış bir dizi hizmet sunar."
    />
  </div>

  <div id="vehicles" data-section="vehicles">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Ekonomik Sedan",
          price: "₺800 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/business-woman-going-car_23-2148213540.jpg",
          imageAlt: "Ekonomik sedan araba",
        },
        {
          id: "p2",
          name: "Aile SUV",
          price: "₺1200 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-tourist-couple-sea_23-2148637298.jpg",
          imageAlt: "Aile SUV araba",
        },
        {
          id: "p3",
          name: "Şehir Hatchback",
          price: "₺750 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-getting-car_23-2148999054.jpg",
          imageAlt: "Şehir hatchback araba",
        },
        {
          id: "p4",
          name: "Elektrikli Araç",
          price: "₺1500 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/road-trip-concept-with-group-friends_23-2148195688.jpg",
          imageAlt: "Elektrikli araba",
        },
        {
          id: "p5",
          name: "Ticari Minivan",
          price: "₺1100 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-interior-new-car_1232-1708.jpg",
          imageAlt: "Ticari minivan",
        },
        {
          id: "p6",
          name: "Lüks Coupe",
          price: "₺2500 / gün",
          imageSrc: "http://img.b2bpic.net/free-photo/details-car-standing-car-showroom_1303-29468.jpg",
          imageAlt: "Lüks coupe araba",
        },
      ]}
      title="Size Özel Araçlarımız"
      description="Ekonomikten lükse, her ihtiyaca uygun geniş araç filomuzla PrimeGo'da hayalinizdeki aracı bulun."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "plan-daily",
          title: "Günlük Kiralama",
          price: "₺900",
          period: "/ gün",
          features: [
            "Sınırsız Kilometre",
            "Kasko Sigortası",
            "7/24 Yol Yardımı",
            "Hızlı Teslimat",
          ],
          button: {
            text: "Şimdi Kirala",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-car-keys-passing-customers-hands_329181-20022.jpg",
          imageAlt: "Günlük kiralama anahtarı",
        },
        {
          id: "plan-weekly",
          title: "Haftalık Kiralama",
          price: "₺5500",
          period: "/ hafta",
          features: [
            "Sınırsız Kilometre",
            "Gelişmiş Kasko",
            "Öncelikli Yol Yardımı",
            "Havaalanı Teslimatı",
          ],
          button: {
            text: "Şimdi Kirala",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/woman-holding-back-happy-lady-near-man-leaning-out-from-car_23-2148039081.jpg",
          imageAlt: "Haftalık kiralama takvimi",
        },
        {
          id: "plan-monthly",
          title: "Aylık Kiralama",
          price: "₺20000",
          period: "/ ay",
          features: [
            "Sınırsız Kilometre",
            "Full Kasko Paketi",
            "Premium Yol Yardımı",
            "Ev/Ofis Teslimatı",
            "Özel Müşteri Temsilcisi",
          ],
          button: {
            text: "Şimdi Kirala",
            href: "#contact",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/couple-sitting-car-pointing-map_23-2147874668.jpg",
          imageAlt: "Aylık kiralama sözleşmesi",
        },
      ]}
      title="Esnek Kiralama Planlarımız"
      description="İhtiyaçlarınıza en uygun kiralama süresi ve paketi seçin. PrimeGo'da şeffaf fiyatlandırma ile sürprizlerle karşılaşmayın."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Burak Can",
          role: "Mühendis",
          company: "Teknoloji A.Ş.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pleased-young-bald-call-center-man-standing-profile-view-pointing-isolated-crimson-background-with-copy-space_141793-84088.jpg",
          imageAlt: "Burak Can",
        },
        {
          id: "t2",
          name: "Deniz Aktaş",
          role: "Pazarlama Müdürü",
          company: "Dijital Çözümler",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cartoon-style-character-traveling_23-2151129652.jpg",
          imageAlt: "Deniz Aktaş",
        },
        {
          id: "t3",
          name: "Gamze Polat",
          role: "Öğretmen",
          company: "Eğitim Kurumları",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/casual-smile-street-style-background-spring_1139-777.jpg",
          imageAlt: "Gamze Polat",
        },
        {
          id: "t4",
          name: "Emre Erdem",
          role: "Serbest Meslek",
          company: "Freelancer",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-african-young-lady-walking-outdoors-beach_171337-16228.jpg",
          imageAlt: "Emre Erdem",
        },
        {
          id: "t5",
          name: "Seda Yılmaz",
          role: "Yönetici Asistanı",
          company: "Kurumsal Hizmetler",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/head-shot-happy-beautiful-young-woman-posing-indoors-looking-camera-smiling_74855-10218.jpg",
          imageAlt: "Seda Yılmaz",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Müşteri Memnuniyeti",
        },
        {
          value: "5.0",
          label: "Ortalama Puan",
        },
        {
          value: "100+",
          label: "Yorum",
        },
      ]}
      title="Müşterilerimiz Ne Diyor?"
      description="PrimeGo ailesi olarak müşteri memnuniyetini her şeyin üzerinde tutuyoruz. Deneyimlerini paylaşan müşterilerimizden bazıları:"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "faq1",
          title: "Araç kiralama için hangi belgelere ihtiyacım var?",
          content: "Araç kiralamak için geçerli bir sürücü belgesi, kimlik veya pasaport ve kredi kartı gerekmektedir.",
        },
        {
          id: "faq2",
          title: "Kiralama ücretine neler dahildir?",
          content: "Kiralama ücretine genellikle kasko sigortası ve sınırsız kilometre dahildir. Detaylı bilgi için rezervasyon yaparken ilgili paketi inceleyebilirsiniz.",
        },
        {
          id: "faq3",
          title: "Aracı teslim alırken nelere dikkat etmeliyim?",
          content: "Aracı teslim alırken yakıt seviyesini, araçtaki hasarları ve varsa eksik ekipmanları kontrol etmeniz önemlidir. Teslimat görevlisiyle birlikte tutanak imzalayınız.",
        },
        {
          id: "faq4",
          title: "Araç arızası durumunda ne yapmalıyım?",
          content: "Araç arızası durumunda hemen PrimeGo yol yardım hattını arayınız. Ekibimiz en kısa sürede size destek sağlayacaktır.",
        },
      ]}
      title="Sıkça Sorulan Sorular"
      description="Araç kiralama süreci hakkında merak ettikleriniz mi var? Sıkça sorulan sorular bölümümüzden yanıtları bulabilirsiniz."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="İletişim"
      title="Hemen Rezervasyon Yapın veya Bize Ulaşın"
      description="PrimeGo ile Samsun'da sorunsuz bir araç kiralama deneyimi için bizimle iletişime geçin. Ekibimiz size yardımcı olmaktan mutluluk duyacaktır.\n\nAdres: İstasyon, Cumhuriyet Cd. no:118\\1, 55060 İlkadım/Samsun\nTelefon: 0546 117 46 71\nÇalışma saatleri: Açık · Kapanış saati: 18:00"
      inputPlaceholder="E-posta adresiniz"
      buttonText="Gönder"
      termsText="Göndererek hizmet koşullarımızı kabul etmiş olursunuz."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="PrimeGo"
      columns={[
        {
          title: "Hızlı Linkler",
          items: [
            {
              label: "Anasayfa",
              href: "#home",
            },
            {
              label: "Hakkımızda",
              href: "#about",
            },
            {
              label: "Araçlar",
              href: "#vehicles",
            },
            {
              label: "Hizmetler",
              href: "#services",
            },
          ],
        },
        {
          title: "Destek",
          items: [
            {
              label: "SSS",
              href: "#faq",
            },
            {
              label: "İletişim",
              href: "#contact",
            },
            {
              label: "Yardım Merkezi",
              href: "#",
            },
          ],
        },
        {
          title: "Yasal",
          items: [
            {
              label: "Gizlilik Politikası",
              href: "#",
            },
            {
              label: "Kullanım Koşulları",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 PrimeGo. Tüm Hakları Saklıdır."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
