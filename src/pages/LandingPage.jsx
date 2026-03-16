import { useState, useEffect, useRef } from 'react'
import '../index.css'

// ===================== DATA =====================
const features = [
  {
    icon: '🔬',
    title: 'Nhận Diện Tức Thì',
    desc: 'Chụp ảnh bất kỳ loại cây nào, AI của chúng tôi sẽ nhận diện chính xác trong vòng 3 giây với độ chính xác lên đến 98%.',
  },
  {
    icon: '💧',
    title: 'Lịch Tưới Cây',
    desc: 'Nhận thông báo tưới nước đúng thời điểm, tự động lập lịch dựa trên loại cây, mùa vụ và điều kiện thời tiết.',
  },
  {
    icon: '🌡️',
    title: 'Chuẩn Đoán Bệnh',
    desc: 'Phát hiện sớm dấu hiệu sâu bệnh, thiếu nước, thiếu ánh sáng và đề xuất biện pháp xử lý phù hợp.',
  },
  {
    icon: '📚',
    title: 'Thư Viện 50,000+ Cây',
    desc: 'Cơ sở dữ liệu khổng lồ với hơn 50,000 loài cây, hoa, rau củ từ khắp nơi trên thế giới.',
  },
  {
    icon: '🤖',
    title: 'AI Tư Vấn Riêng',
    desc: 'Chatbot AI chuyên về cây cảnh, sẵn sàng trả lời mọi câu hỏi chăm sóc cây bất kỳ lúc nào.',
  },
  {
    icon: '🌍',
    title: 'Cộng Đồng Yêu Cây',
    desc: 'Tham gia cộng đồng hơn 1 triệu người Việt yêu cây cảnh, chia sẻ kinh nghiệm và mẹo chăm sóc.',
  },
]

const steps = [
  { icon: '📸', num: '01', title: 'Chụp Ảnh', desc: 'Mở app và chụp ảnh bất kỳ loại cây, hoa hay lá cây bạn muốn nhận diện' },
  { icon: '🔍', num: '02', title: 'AI Phân Tích', desc: 'Hệ thống AI tiên tiến phân tích ảnh và tìm kiếm trong cơ sở dữ liệu 50,000 loài' },
  { icon: '📋', num: '03', title: 'Xem Kết Quả', desc: 'Nhận thông tin chi tiết về tên cây, nguồn gốc, đặc điểm và cách chăm sóc' },
  { icon: '🌱', num: '04', title: 'Chăm Sóc', desc: 'Theo dõi lịch chăm sóc, nhận nhắc nhở và lời khuyên từ AI mỗi ngày' },
]

const plants = [
  { emoji: '🌺', name: 'Hoa Hồng', latin: 'Rosa', tag: 'tag-flower', tagText: 'Hoa' },
  { emoji: '🌿', name: 'Lô Hội', latin: 'Aloe Vera', tag: 'tag-indoor', tagText: 'Nội thất' },
  { emoji: '🍃', name: 'Bạc Hà', latin: 'Mentha', tag: 'tag-herb', tagText: 'Thảo mộc' },
  { emoji: '🌲', name: 'Xương Rồng', latin: 'Cactaceae', tag: 'tag-indoor', tagText: 'Nội thất' },
  { emoji: '🌻', name: 'Hướng Dương', latin: 'Helianthus', tag: 'tag-flower', tagText: 'Hoa' },
  { emoji: '🍀', name: 'Sen Đá', latin: 'Echeveria', tag: 'tag-indoor', tagText: 'Nội thất' },
  { emoji: '🌾', name: 'Oải Hương', latin: 'Lavandula', tag: 'tag-herb', tagText: 'Thảo mộc' },
  { emoji: '🌳', name: 'Bonsai Tùng', latin: 'Pinus', tag: 'tag-tree', tagText: 'Cây cảnh' },
]

const testimonials = [
  {
    stars: 5,
    text: 'PlantCare giúp mình nhận diện được loại cây mà mình mua đã lâu mà không biết tên. Chỉ cần chụp ảnh là có kết quả ngay, cực kỳ chính xác!',
    name: 'Nguyễn Thị Lan',
    role: 'Người yêu cây cảnh, Hà Nội',
    initials: 'NL',
  },
  {
    stars: 5,
    text: 'Nhờ tính năng chuẩn đoán bệnh, mình phát hiện sớm cây hồng bị nấm và chữa kịp thời. App này là người bạn đồng hành không thể thiếu của mình!',
    name: 'Trần Minh Khoa',
    role: 'Nông dân trẻ, Đà Lạt',
    initials: 'TK',
  },
  {
    stars: 5,
    text: 'Lịch tưới cây thông minh giúp mình không bao giờ quên tưới cây nữa. AI chatbot còn tư vấn rất chi tiết về từng loại cây. Tuyệt vời!',
    name: 'Phạm Thu Hà',
    role: 'Giáo viên, TP. Hồ Chí Minh',
    initials: 'PH',
  },
]

const faqs = [
  {
    q: 'PlantCare nhận diện được bao nhiêu loại cây?',
    a: 'PlantCare có cơ sở dữ liệu với hơn 50,000 loài cây từ khắp nơi trên thế giới, bao gồm cây nội thất, cây ngoài trời, hoa, rau củ, thảo mộc và cây rừng. Dữ liệu được cập nhật liên tục bởi đội ngũ chuyên gia thực vật học.',
  },
  {
    q: 'Ứng dụng có cần kết nối internet không?',
    a: 'Tính năng nhận diện AI yêu cầu kết nối internet. Tuy nhiên, thư viện cây cảnh và lịch chăm sóc đã lưu sẵn và có thể sử dụng ngoại tuyến sau khi tải về.',
  },
  {
    q: 'PlantCare có miễn phí không?',
    a: 'PlantCare có phiên bản miễn phí với đầy đủ tính năng cơ bản. Phiên bản Premium cung cấp nhận diện không giới hạn, AI chatbot nâng cao và theo dõi nhiều khu vườn hơn.',
  },
  {
    q: 'Làm thế nào để cài đặt ứng dụng?',
    a: 'Bạn có thể tải file APK từ nút "Tải APK" trên trang web này. Sau khi tải về, mở file APK và cài đặt theo hướng dẫn. Bạn có thể cần bật "Cài đặt từ nguồn không xác định" trong phần cài đặt bảo mật của điện thoại.',
  },
  {
    q: 'PlantCare hỗ trợ ngôn ngữ nào?',
    a: 'Hiện tại PlantCare hỗ trợ đầy đủ tiếng Việt và tiếng Anh. Chúng tôi đang phát triển thêm các ngôn ngữ khác trong các phiên bản tới.',
  },
]

// ===================== COMPONENTS =====================

// Floating particles
function Particles() {
  return (
    <div className="hero-particles" aria-hidden="true">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${Math.random() * 100}%`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
            animationDuration: `${6 + Math.random() * 8}s`,
            animationDelay: `${Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  )
}

// Scroll reveal hook
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    if (!ref.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    const els = ref.current.querySelectorAll('.reveal')
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return ref
}

// Nav
function Navbar({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { label: 'Tính năng', href: '#features' },
    { label: 'Cách dùng', href: '#how' },
    { label: 'Khám phá', href: '#plants' },
    { label: 'Đánh giá', href: '#reviews' },
    { label: 'Hỏi đáp', href: '#faq' },
  ]

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
      <a href="#" className="nav-logo" aria-label="PlantCare home">
        <div className="nav-logo-icon">🌿</div>
        <span className="nav-logo-text">Plant<span>Care</span></span>
      </a>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
          </li>
        ))}
        <li>
          <a href="#download" className="nav-cta" onClick={() => setMenuOpen(false)}>
            Tải App
          </a>
        </li>
      </ul>

      <button
        className="nav-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        aria-expanded={menuOpen}
      >
        <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
        <span style={{ opacity: menuOpen ? 0 : 1 }} />
        <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
      </button>
    </nav>
  )
}

// Hero
function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />
      <Particles />

      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="badge-dot" />
            Ứng dụng chăm sóc cây #1 Việt Nam
          </div>
          <h1 className="hero-title">
            Chăm Sóc Cây<br />
            Thông Minh Với<br />
            <span className="highlight">Sức Mạnh AI</span>
          </h1>
          <p className="hero-desc">
            Chụp ảnh bất kỳ loại cây, nhận diện ngay lập tức, lịch chăm sóc thông minh
            và chuẩn đoán bệnh cây – tất cả trong một ứng dụng đơn giản.
          </p>
          <div className="hero-actions">
            <a href="#download" className="btn-primary" id="hero-download-btn">
              <span>📱</span>
              <span>Tải Về Miễn Phí</span>
            </a>
            <a href="#how" className="btn-secondary">
              <span>▶</span>
              <span>Xem Demo</span>
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Loài Cây</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1M+</span>
              <span className="stat-label">Người Dùng</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">98%</span>
              <span className="stat-label">Độ Chính Xác</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">4.9★</span>
              <span className="stat-label">Đánh Giá</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-phone-wrap">
            <img
              src="/app_mockup.png"
              alt="PlantCare App Interface"
              className="hero-phone-img"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// Features
function Features() {
  const ref = useReveal()
  return (
    <section className="features-section" id="features" ref={ref}>
      <div className="section" style={{ padding: '0 0' }}>
        <div className="reveal">
          <span className="section-tag">✨ Tính Năng Nổi Bật</span>
          <h2 className="section-title">
            Mọi thứ bạn cần để<br />
            <span className="text-green">chăm sóc cây hoàn hảo</span>
          </h2>
          <p className="section-desc">
            PlantCare tích hợp trí tuệ nhân tạo tiên tiến, giúp bạn trở thành người chăm cây chuyên nghiệp ngay từ ngày đầu.
          </p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div
              className="feature-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// How it works
function HowItWorks() {
  const ref = useReveal()
  return (
    <section className="how-section" id="how" ref={ref}>
      <div className="section" style={{ padding: '0 0' }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 0' }}>
          <span className="section-tag">🚀 Cách Sử Dụng</span>
          <h2 className="section-title">
            Chỉ <span className="text-green">4 bước đơn giản</span><br />
            để bắt đầu hành trình
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Không cần kinh nghiệm, không cần kiến thức chuyên môn – PlantCare sẽ hướng dẫn bạn từng bước.
          </p>
        </div>
        <div className="steps-container">
          {steps.map((s, i) => (
            <div
              className="step-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="step-number">
                <span>{s.icon}</span>
              </div>
              <h3 className="step-title">{s.num}. {s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Plants Showcase
function PlantsShowcase() {
  const ref = useReveal()
  const categories = ['Tất cả', 'Nội thất', 'Hoa', 'Thảo mộc', 'Cây cảnh']
  const [active, setActive] = useState('Tất cả')

  return (
    <section className="showcase-section" id="plants" ref={ref}>
      <div className="section" style={{ padding: '0 0' }}>
        <div className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-tag">🌱 Khám Phá</span>
            <h2 className="section-title">
              Thư viện <span className="text-green">50,000+</span><br />
              loài cây cảnh
            </h2>
          </div>
          <a href="#download" className="btn-secondary" style={{ flexShrink: 0 }}>
            Xem Tất Cả →
          </a>
        </div>

        <div className="plants-slider">
          {categories.map((c) => (
            <button
              key={c}
              id={`cat-${c}`}
              className={`plant-chip${active === c ? ' active' : ''}`}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="plants-grid">
          {plants.map((p, i) => (
            <div
              className="plant-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="plant-card-img">
                <span>{p.emoji}</span>
              </div>
              <div className="plant-card-info">
                <div className="plant-card-name">{p.name}</div>
                <div className="plant-card-latin">{p.latin}</div>
                <span className={`plant-card-tag ${p.tag}`}>{p.tagText}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Download
function Download() {
  const ref = useReveal()
  // Replace with actual APK link
  const APK_URL = '#'

  return (
    <section className="download-section" id="download" ref={ref}>
      <div className="download-inner reveal">
        <div className="download-left">
          <span className="section-tag">📲 Tải Về Ngay</span>
          <h2 className="download-title">
            Bắt đầu hành trình<br />
            <span className="text-green">xanh</span> của bạn
          </h2>
          <p className="download-desc">
            Tải PlantCare miễn phí ngay hôm nay và khám phá thế giới cây cảnh kỳ diệu.
            Hơn 1 triệu người Việt đã tin dùng, bạn còn chờ gì nữa?
          </p>
          <div className="download-buttons">
            <a
              href={APK_URL}
              className="btn-download"
              id="download-apk-btn"
              download
              aria-label="Tải file APK PlantCare"
            >
              <span className="btn-download-icon">🤖</span>
              <div className="btn-download-text">
                <small>Tải xuống file</small>
                <strong>APK Android</strong>
              </div>
            </a>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            ✓ Miễn phí&nbsp;&nbsp;✓ Không quảng cáo&nbsp;&nbsp;✓ Bảo mật an toàn
          </p>
        </div>
        <div className="download-visual">
          <img
            src="/app_mockup.png"
            alt="PlantCare trên điện thoại Android"
            className="download-phone"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

// Testimonials
function Testimonials() {
  const ref = useReveal()
  return (
    <section className="testimonials-section" id="reviews" ref={ref}>
      <div className="section" style={{ padding: '0 0' }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 0' }}>
          <span className="section-tag">💬 Đánh Giá</span>
          <h2 className="section-title">
            Hơn 1 triệu người<br />
            <span className="text-green">tin yêu PlantCare</span>
          </h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              className="testi-card reveal"
              key={i}
              style={{ transitionDelay: `${i * 0.12}s` }}
            >
              <div className="testi-stars">{'★'.repeat(t.stars)}</div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.initials}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const ref = useReveal()

  return (
    <section className="faq-section" id="faq" ref={ref}>
      <div className="section" style={{ padding: '0 0' }}>
        <div className="reveal" style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 0' }}>
          <span className="section-tag">❓ Hỏi Đáp</span>
          <h2 className="section-title">
            Câu hỏi <span className="text-green">thường gặp</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Giải đáp mọi thắc mắc của bạn về PlantCare
          </p>
        </div>
        <div className="faq-container">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="reveal"
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className={`faq-item${openIndex === i ? ' open' : ''}`}>
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  id={`faq-q-${i}`}
                >
                  {f.q}
                  <div className="faq-icon">+</div>
                </button>
                <div className="faq-answer" role="region">
                  <div className="faq-answer-inner">{f.a}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#" className="footer-logo">
              <div className="footer-logo-icon">🌿</div>
              <span className="footer-logo-text">Plant<span>Care</span></span>
            </a>
            <p className="footer-tagline">
              Ứng dụng chăm sóc cây thông minh hàng đầu Việt Nam, được tin dùng bởi hơn 1 triệu người yêu cây cảnh.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-btn" aria-label="Facebook">📘</a>
              <a href="#" className="social-btn" aria-label="YouTube">▶</a>
              <a href="#" className="social-btn" aria-label="TikTok">🎵</a>
              <a href="#" className="social-btn" aria-label="Instagram">📸</a>
            </div>
          </div>

          <div>
            <div className="footer-links-title">Sản Phẩm</div>
            <ul className="footer-links">
              <li><a href="#features">Tính Năng</a></li>
              <li><a href="#download">Tải App</a></li>
              <li><a href="#plants">Thư Viện Cây</a></li>
              <li><a href="#reviews">Đánh Giá</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-links-title">Hỗ Trợ</div>
            <ul className="footer-links">
              <li><a href="#faq">Câu Hỏi Thường Gặp</a></li>
              <li><a href="#">Hướng Dẫn Sử Dụng</a></li>
              <li><a href="#">Liên Hệ</a></li>
              <li><a href="#">Báo Lỗi</a></li>
            </ul>
          </div>

          <div>
            <div className="footer-links-title">Pháp Lý</div>
            <ul className="footer-links">
              <li><a href="#">Điều Khoản Dịch Vụ</a></li>
              <li><a href="#">Chính Sách Bảo Mật</a></li>
              <li><a href="#">Quyền Riêng Tư</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} <span>PlantCare</span>. Được phát triển với ❤️ tại Việt Nam.
          </p>
          <p className="footer-copy">
            Made with 🌿 bởi đội ngũ PlantCare
          </p>
        </div>
      </div>
    </footer>
  )
}

// ===================== MAIN APP =====================
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest('.nav')) setMenuOpen(false)
    }
    if (menuOpen) document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [menuOpen])

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PlantsShowcase />
        <Download />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
