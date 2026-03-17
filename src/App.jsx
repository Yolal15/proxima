import { useEffect, useRef, useState } from 'react';

const services = [
  {
    icon: '⚙',
    title: 'Scale-up & Technology Transfer',
    items: [
      'Small-scale supply of APIs and intermediates',
      'Gram to kilogram synthesis',
      'Non-GMP synthetic scale-up',
      'Stability studies'
    ]
  },
  {
    icon: '⚓',
    title: 'Custom Synthesis',
    items: [
      'Deuterium analogues and intermediates',
      'Route scouting and design',
      'Process research and development',
      'Custom chemical synthesis'
    ]
  },
  {
    icon: '🏭',
    title: 'Contract Manufacturing',
    items: ['Intermediates and APIs', 'Technology transfer', 'Contract manufacturing services']
  },
  {
    icon: '🔬',
    title: 'Research & Development',
    items: [
      'Discovery chemistry: hit-to-lead, lead identification & optimization',
      'Focused library design and synthesis',
      'Synthesis of novel and reference compounds'
    ]
  },
  {
    icon: '📄',
    title: 'Process Development',
    items: [
      'Route scouting and process development (CMC)',
      'Process validation',
      'Regulatory support and tech transfer'
    ]
  },
  {
    icon: '✨',
    title: 'Specialty Services',
    items: [
      'Designing and producing targeted chemical impurities',
      'Supplying hard-to-source chemicals',
      'Streamlining research processes'
    ]
  }
];

const products = [
  {
    icon: '🧪',
    title: 'Pharmaceutical Reference Standards',
    description:
      'High-purity pharmaceutical reference standards for method development, assay calibration, stability testing, and regulatory documentation across API and formulation workflows.'
  },
  {
    icon: '⚔',
    title: 'Stable Isotope Labelled Products',
    description:
      'Isotopically enriched compounds for use as internal standards in bioanalytical and metabolic studies.'
  },
  {
    icon: '📊',
    title: 'Metabolites',
    description:
      'Authentic metabolite standards for DMPK studies, biosimilar development, and regulatory submissions.'
  },
  {
    icon: '⚙',
    title: 'Complex Research Products',
    description:
      'Highly complex molecules synthesized with precision for cutting-edge pharmaceutical research programmes.'
  },
  {
    icon: '🔧',
    title: 'Impurity Standards',
    description:
      'Characterized chemical impurities designed for method development, validation, and regulatory filings.'
  },
  {
    icon: '📑',
    title: 'Custom & Hard-to-Source Chemicals',
    description:
      'Bespoke synthesis and sourcing of rare or proprietary compounds to accelerate your pipeline.'
  }
];

const impactStats = [
  {
    icon: '◎',
    value: 2038,
    label: 'Total Research Programs'
  },
  {
    icon: '👥',
    value: 20012,
    label: 'Total Client Collaborations'
  },
  {
    icon: '🏢',
    value: 12182,
    label: 'Organizations Supported'
  }
];

const partnerInstitutions = [
  'IIT Collaboration Network',
  'Biotech Industry Council',
  'Directorate of Industries',
  'Clinical Research Partners',
  'Analytical Excellence Labs',
  'Regulatory Science Forum',
  'Innovation Hubs'
];

const experts = [
  {
    name: 'Dr. Ram Kumar',
    degree: 'PhD (Medicinal Chemistry)',
    role: 'Chief Scientific Officer',
    initials: 'RK',
    image: '/rk.jpeg'
  },
  {
    name: 'Dr. Sita Reddy',
    degree: 'M.Pharm, PhD',
    role: 'Head of Research & Development',
    initials: 'SR',
    image: '/sr.jpeg'
  },
  {
    name: 'Dr. Radha Iyer',
    degree: 'PharmD, MBA',
    role: 'Strategic Development Advisor',
    initials: 'RI',
    image: '/ri.jpeg'
  }
];

const initialForm = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: ''
};

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [animatedImpactValues, setAnimatedImpactValues] = useState(impactStats.map(() => 0));
  const [hasStartedImpactAnimation, setHasStartedImpactAnimation] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [formMessage, setFormMessage] = useState('');
  const [formError, setFormError] = useState(false);
  const impactSectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!impactSectionRef.current || hasStartedImpactAnimation) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined') {
      setHasStartedImpactAnimation(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStartedImpactAnimation(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(impactSectionRef.current);

    return () => observer.disconnect();
  }, [hasStartedImpactAnimation]);

  useEffect(() => {
    if (!hasStartedImpactAnimation) {
      return;
    }

    const duration = 1600;
    const targets = impactStats.map((stat) => stat.value);
    const animationStart = performance.now();
    let animationFrameId;

    const updateValues = (currentTime) => {
      const elapsed = currentTime - animationStart;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setAnimatedImpactValues(targets.map((target) => Math.round(target * easedProgress)));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateValues);
      } else {
        setAnimatedImpactValues(targets);
      }
    };

    animationFrameId = requestAnimationFrame(updateValues);

    return () => cancelAnimationFrame(animationFrameId);
  }, [hasStartedImpactAnimation]);

  const closeNav = () => setIsNavOpen(false);

  const onInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const onSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFormError(true);
      setFormMessage('Please fill in all required fields.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFormError(true);
      setFormMessage('Please enter a valid email address.');
      return;
    }

    setFormError(false);
    setFormMessage('Thank you! Your message has been sent. We will get back to you shortly.');
    setFormData(initialForm);
  };

  return (
    <>
      <header id="header" className={isScrolled ? 'scrolled' : ''}>
        <nav className="navbar">
          <div className="logo">
            <span className="logo-primary">Proxima</span>
            <span className="logo-secondary">Life Science</span>
          </div>
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            aria-expanded={isNavOpen ? 'true' : 'false'}
            onClick={() => setIsNavOpen((open) => !open)}
          >
            ☰
          </button>
          <ul className={`nav-links${isNavOpen ? ' open' : ''}`}>
            <li>
              <a href="#about" onClick={closeNav}>
                About Us
              </a>
            </li>
            <li>
              <a href="#mission" onClick={closeNav}>
                Mission & Vision
              </a>
            </li>
            <li>
              <a href="#services" onClick={closeNav}>
                Services
              </a>
            </li>
            <li>
              <a href="#products" onClick={closeNav}>
                Products
              </a>
            </li>
            <li>
              <a href="#contact" className="btn-nav" onClick={closeNav}>
                Contact Us
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <h1>Proxima Life Science Private Limited</h1>
          <p>Your trusted CRO & CDMO partner for small and large molecule development and manufacturing.</p>
          <a href="#contact" className="btn-primary">
            Get In Touch
          </a>
        </div>
      </section>

      <section className="impact-band section-light" ref={impactSectionRef}>
        <div className="container">
          <div className="impact-grid">
            {impactStats.map((stat, index) => (
              <article className="impact-card" key={stat.label}>
                <div className="impact-icon">{stat.icon}</div>
                <p className="impact-value">{animatedImpactValues[index].toLocaleString('en-US')}</p>
                <p className="impact-label">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="floating-actions" aria-label="Quick actions">
        <a href="#services" className="floating-action floating-action-primary">
          🔎 Find Service Program
        </a>
        <a href="#contact" className="floating-action floating-action-accent">
          ⚡ Register Yourself
        </a>
      </div>

      <section id="about" className="section section-light">
        <div className="container">
          <h2 className="section-title">About Us</h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Proxima Life Science Private Limited is a trusted partner for development and manufacturing organizations,
                offering integrated CRO (discovery) and CDMO services for small and large molecules to global pharma
                companies.
              </p>
              <p>
                We specialize in developing high-quality pharmaceutical reference standards, stable isotope labelled
                products, metabolites, and complex research products. Our operations are built on the principles of
                compliance, information security, quality, and sustainability, making us a versatile partner to major
                pharmaceutical companies.
              </p>
              <p>
                We have been supplying top-notch reference standards and research chemicals to leading pharma, biotech, and
                diagnostic companies worldwide. Our dedicated team works tirelessly to develop and deliver customized
                compounds, evolving with the ever-changing demands of the global pharmaceutical sector.
              </p>
            </div>
            <div className="about-side">
              <div className="about-video-card">
                <p className="about-video-title">Company Introduction</p>
                <div className="about-video-frame">
                  <iframe
                    src="https://www.youtube.com/embed/mHzwqzHDJ0k"
                    title="Proxima Life Science Video"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="about-pillars about-pillars-below">
            {['Compliance', 'Information Security', 'Quality', 'Sustainability'].map((pillar) => (
              <div className="pillar" key={pillar}>
                <span className="pillar-icon">●</span>
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="mission" className="section section-dark mission-section">
        <div className="container">
          <h2 className="section-title">Our Mission & Vision</h2>
          <div className="mv-grid">
            <div className="mv-card">
              <div className="mv-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To deliver high-quality research products and services that meet our clients&apos; needs in a timely,
                confidential, and cost-effective manner. We prioritize building long-term relationships with our clients,
                focusing on their success over short-term gains. Our goal is to establish global leadership in research
                services and advanced healthcare solutions, ultimately enhancing the quality of life for humanity.
              </p>
            </div>
            <div className="mv-card">
              <div className="mv-icon">🌎</div>
              <h3>Our Vision</h3>
              <p>
                To strengthen the global pharmaceutical industry by empowering businesses to maximize their potential in
                drug discovery, development, and commercialization through collaborative research expertise. We aspire to be
                the world&apos;s leading biopharma company, transforming patients&apos; lives and creating long-term value for our
                stakeholders.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section section-light">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            At Proxima Life Science, we offer a range of services to support your pharmaceutical and biotech needs.
          </p>
          <div className="services-grid">
            {services.map((service) => (
              <div className="service-card" key={service.title}>
                <div className="flip-card-inner">
                  <div className="flip-card-face flip-card-front">
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <ul>
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flip-card-face flip-card-back">
                    <p className="flip-card-kicker">Service Program</p>
                    <h3>{service.title}</h3>
                    <a href="#contact" className="flip-card-link">
                      Learn More →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className="section section-accent">
        <div className="container">
          <h2 className="section-title">Our Products</h2>
          <p className="section-subtitle">
            We deliver a wide range of high-purity research and pharmaceutical products tailored to your exact
            specifications.
          </p>
          <div className="products-grid">
            {products.map((product, index) => (
              <div className={`product-card${index === 1 ? ' is-featured' : ''}`} key={product.title}>
                {product.icon ? <div className="product-icon">{product.icon}</div> : null}
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a href="#contact" className="product-link">
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experts" className="section section-light">
        <div className="container">
          <h2 className="section-title">Our Experts</h2>
          <p className="section-subtitle">Experienced Indian scientists and advisors guiding every stage of development.</p>
          <div className="experts-grid">
            {experts.map((expert) => (
              <article className="expert-card" key={expert.name}>
                {expert.image ? (
                  <img
                    className="expert-photo"
                    src={expert.image}
                    alt={expert.name}
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                      const fallback = event.currentTarget.nextElementSibling;
                      if (fallback) {
                        fallback.style.display = 'grid';
                      }
                    }}
                  />
                ) : null}
                <div className="expert-avatar" aria-hidden="true" style={{ display: expert.image ? 'none' : 'grid' }}>
                  {expert.initials}
                </div>
                <h3>{expert.name}</h3>
                <p className="expert-degree">{expert.degree}</p>
                <p className="expert-role">{expert.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section section-light">
        <div className="container">
          <h2 className="section-title">Contact Us</h2>
          <p className="section-subtitle">
            Get in touch with our team — we would love to discuss how we can support your research goals.
          </p>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>
                    Proxima Life Science Private Limited
                    <br />
                    India
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <p>
                    <a href="mailto:info@proximalifescience.com">info@proximalifescience.com</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>
                    <a href="tel:+911234567890">+91 123 456 7890</a>
                  </p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={onSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    Full Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={onInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">
                    Email Address <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={onInputChange}
                    required
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="company">Company</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={onInputChange}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="service">Service of Interest</label>
                  <select id="service" name="service" value={formData.service} onChange={onInputChange}>
                    <option value="">-- Select a service --</option>
                    <option value="scale-up">Scale-up & Technology Transfer</option>
                    <option value="custom-synthesis">Custom Synthesis</option>
                    <option value="contract-manufacturing">Contract Manufacturing</option>
                    <option value="rd">Research & Development</option>
                    <option value="process-development">Process Development</option>
                    <option value="specialty">Specialty Services</option>
                    <option value="products">Products Enquiry</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="message">
                  Message <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Describe your requirements..."
                  value={formData.message}
                  onChange={onInputChange}
                  required
                />
              </div>
              <button type="submit" className="btn-primary">
                Send Message
              </button>
              <p className="form-success" aria-live="polite" style={formError ? { color: '#e74c3c' } : undefined}>
                {formMessage}
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="partners-strip" aria-label="Implementing partners and institutions">
        <div className="container">
          <h3 className="partners-title">IMPLEMENTING PARTNERS & INSTITUTIONS</h3>
          <div className="partners-grid">
            {partnerInstitutions.map((partner) => (
              <article className="partner-item" key={partner}>
                <div className="partner-badge">🏛</div>
                <p>{partner}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <p className="footer-brand-title">
                <span className="logo-primary">Proxima</span> <span className="logo-secondary">Life Science</span>
              </p>
              <p>Raising standards in pharmaceutical research and development.</p>
              <p>Empowering global pharma innovation through trusted scientific execution.</p>
              <p className="footer-address-title">Corporate Office</p>
              <p className="footer-address-line">Proxima Life Science Private Limited</p>
              <p className="footer-address-line">Hyderabad, Telangana, India</p>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li>
                  <a href="#about">About Us</a>
                </li>
                <li>
                  <a href="#mission">Mission & Vision</a>
                </li>
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#products">Products</a>
                </li>
                <li>
                  <a href="#contact">Contact Us</a>
                </li>
              </ul>
            </div>

            <div className="footer-links">
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href="#contact">Privacy Policy</a>
                </li>
                <li>
                  <a href="#contact">Terms of Use</a>
                </li>
                <li>
                  <a href="#contact">Accessibility</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 Proxima Life Science Private Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
