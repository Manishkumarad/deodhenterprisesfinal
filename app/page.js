'use client'

import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import Script from 'next/script'
// Chat widget dynamic import removed
import styles from './home.module.css'
import Carousel from './components/Carousel'
import FeaturedStories from './components/FeaturedStories'

// ChatWidget removed per user request

const HERO_BG_IMAGES = [
  '/images/hero-section-1-bg.jpg',
  '/images/hero-section-2-bg.jpg',
  '/images/hero-section-3-bg.jpg',
  '/images/hero-section-4-bg.jpg',
  '/images/hero-section-5-bg.jpg',
]

export default function Page() {
  const [heroBgIndex, setHeroBgIndex] = React.useState(0)

  const animateStats = () => {
    const counters = document.querySelectorAll('.stat-number')

    counters.forEach((counter) => {
      const target = Number(counter.getAttribute('data-target') || '0')
      if (!Number.isFinite(target)) return

      const durationMs = 1200
      const start = performance.now()

      const update = (now) => {
        const progress = Math.min((now - start) / durationMs, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const value = Math.round(target * eased)
        counter.textContent = `${value}`

        if (progress < 1) {
          requestAnimationFrame(update)
        }
      }

      counter.textContent = '0'
      requestAnimationFrame(update)
    })
  }
  const toggleFAQ = (element) => {
    const parentItem = element.closest('.faq-item') || element.closest('.paa-item')
    if (parentItem) {
      const isActive = parentItem.classList.contains('active')
      
      // Close all items in the same container
      const container = parentItem.parentElement
      const allItems = container.querySelectorAll('.faq-item, .paa-item')
      allItems.forEach(item => item.classList.remove('active'))
      
      // Open clicked item if it wasn't already open
      if (!isActive) {
        parentItem.classList.add('active')
      }
    }
  }
  const selectBudget = () => {}
  const submitEnquiry = () => {}
  React.useEffect(() => {
    // Animate stats when they come into view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats()
          observer.unobserve(entry.target)
        }
      })
    })
    
    const statsSection = document.querySelector('.stats-counter')
    if (statsSection) {
      observer.observe(statsSection)
    }

    return () => observer.disconnect()
  }, [])

  React.useEffect(() => {
    let timer
    const startRotation = setTimeout(() => {
      timer = setInterval(() => {
        setHeroBgIndex((prev) => (prev + 1) % HERO_BG_IMAGES.length)
      }, 4200)
    }, 3500)

    return () => {
      clearTimeout(startRotation)
      if (timer) clearInterval(timer)
    }
  }, [])

  // Chat widget idle-loading removed

  return (
    <div className={styles.page}>
      {/* Chat widget removed */}

      {/* POSITIONING BANNER */}
      <div className="positioning-banner">
        <p className="positioning-text">🚀 AI-Powered Digital Engineering & CRM Systems</p>
      </div>

      {/* HERO */}
      <section className={`hero ${styles.homeHero}`}>
        <div className={styles.heroBackground} aria-hidden>
          <Image
            key={HERO_BG_IMAGES[heroBgIndex]}
            src={HERO_BG_IMAGES[heroBgIndex]}
            alt=""
            fill
            priority={heroBgIndex === 0}
            sizes="100vw"
            quality={72}
            className={styles.heroBgImage}
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className="hero-inner">
          <div>
            <div className="hero-badge fade-up"><span className="badge-dot"></span> AI Strategy, Build & Automation</div>
            <h1 className="fade-up delay-1" style={{ lineHeight: 1.08 }}>
              <span style={{ color: '#93c5fd' }}>Building the Operating System</span>
              <br />
              <span style={{ color: '#e6f6ff' }}>for Modern Businesses.</span>
            </h1>
            <p className="hero-sub fade-up delay-2">We design, build, and automate web applications and digital products — powered by cutting-edge AI to launch faster and scale further.</p>
            <div className="hero-actions fade-up delay-3">
              <Link href="/book-demo" className="btn-primary">Book a demo</Link>
              <Link href="/contact" className="btn-ghost">Contact us</Link>
            </div>
            <div className="hero-stats fade-up delay-4">
              <div>
                <div className="stat-num">120+</div>
                <div className="stat-label">Projects delivered</div>
              </div>
              <div>
                <div className="stat-num">40%</div>
                <div className="stat-label">Faster launch time</div>
              </div>
              <div>
                <div className="stat-num">98%</div>
                <div className="stat-label">Client satisfaction</div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Carousel removed — using Client Projects showcase below */}

      {/* LOGOS STRIP */}
      <div className="logos-strip">
        <p>Trusted by leading brands and businesses</p>
        <div className="marquee-wrapper">
          <div className="marquee-track">
            {/* Set 1 */}
            <a href="https://www.marriott.com/en-us/hotels/bhocy-courtyard-bhopal/overview/" target="_blank" className="logo-item">🏨 Courtyard by Marriott Bhopal</a>
            <a href="https://www.branchesgrillandcafe.com/" target="_blank" className="logo-item">🍽️ Branches Grill & Cafe</a>
            <a href="https://thenzone.com/" target="_blank" className="logo-item">🎯 The N Zone</a>
            <a href="https://aawaasrealestate.in/" target="_blank" className="logo-item">🏢 Aawaas Real Estate</a>
            <a href="https://basslake.com/" target="_blank" className="logo-item">🏞️ Bass Lake</a>
            <a href="https://www.oakhurstgrillandwhiskey41.com/" target="_blank" className="logo-item">🥃 Oakhurst Grill & Whiskey 41</a>
            <a href="https://www.wipro.com/" target="_blank" className="logo-item">💻 Scholorai</a>
            <a href="https://vercel.com/" target="_blank" className="logo-item">▲ DCODHA</a>
            <a href="https://stripe.com/" target="_blank" className="logo-item">💳 Stripe</a>
            {/* Set 2 — exact duplicate for seamless infinite loop */}
            <a href="https://www.marriott.com/en-us/hotels/bhocy-courtyard-bhopal/overview/" target="_blank" className="logo-item">🏨 Courtyard by Marriott Bhopal</a>
            <a href="https://www.branchesgrillandcafe.com/" target="_blank" className="logo-item">🍽️ Branches Grill & Cafe</a>
            <a href="https://thenzone.com/" target="_blank" className="logo-item">🎯 The N Zone</a>
            <a href="https://aawaasrealestate.in/" target="_blank" className="logo-item">🏢 Aawaas Real Estate</a>
            <a href="https://basslake.com/" target="_blank" className="logo-item">🏞️ Bass Lake</a>
            <a href="https://www.oakhurstgrillandwhiskey41.com/" target="_blank" className="logo-item">🥃 Oakhurst Grill & Whiskey 41</a>
            <a href="https://www.wipro.com/" target="_blank" className="logo-item">💻 Scholorai</a>
            <a href="https://vercel.com/" target="_blank" className="logo-item">▲ DCODHA</a>
            <a href="https://stripe.com/" target="_blank" className="logo-item">💳 Stripe</a>
          </div>
        </div>
      </div>

  {/* Recent client projects removed per request */}
        {/* TESTIMONIALS moved below near enquiry form */}

      {/* STATS COUNTER */}
      <section className="stats-counter">
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-icon">🚀</span>
            <span className="stat-number" data-target="150">0</span>
            <span className="stat-label">Projects Delivered</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">😊</span>
            <span className="stat-number" data-target="450">0</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">☕</span>
            <span className="stat-number" data-target="10">0</span>
            <span className="stat-label">Coffee Cups</span>
          </div>
          <div className="stat-item">
            <span className="stat-icon">🏆</span>
            <span className="stat-number" data-target="5">0</span>
            <span className="stat-label">Awards Won</span>
          </div>
        </div>
      </section>

      {/* GUARANTEE SECTION */}
      <section className="guarantee-section">
        <div className="guarantee-badge">
          <div className="guarantee-icon">🛡️</div>
          <div className="guarantee-text">
            <h3>100% Satisfaction Guarantee</h3>
            <p>We're not happy until you're happy. Full refund if you're not satisfied!</p>
          </div>
        </div>
        <p style={{maxWidth: '600px', margin: '0 auto', color: 'var(--grey-600)', fontSize: '1.1rem', lineHeight: '1.6'}}>
          We stand behind our work with a rock-solid satisfaction guarantee. If you're not completely thrilled with our services, we'll make it right or refund your investment.
        </p>
      </section>

      {/* PROCESS TIMELINE */}
      <section className="process-timeline">
        <div className="section-head center">
          <div className="section-label">Our Process</div>
          <h2 className="section-title"><span style={{ color: '#0f172a' }}>How We Transform Your Ideas Into Reality</span></h2>
          <p className="section-sub">A proven 4-step process that delivers exceptional results every time</p>
        </div>
        
        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-number">1</div>
              <div className="timeline-dot"></div>
              <h3 className="timeline-title">Discovery & Planning</h3>
              <p className="timeline-description">We dive deep into understanding your business goals, target audience, and technical requirements to create a comprehensive project roadmap.</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-number">2</div>
              <div className="timeline-dot"></div>
              <h3 className="timeline-title">Design & Development</h3>
              <p className="timeline-description">Our expert team crafts stunning designs and develops robust solutions using cutting-edge technologies and best practices.</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-number">3</div>
              <div className="timeline-dot"></div>
              <h3 className="timeline-title">Testing & Refinement</h3>
              <p className="timeline-description">Rigorous quality assurance ensures your product is bug-free, performs optimally, and delivers an exceptional user experience.</p>
            </div>
          </div>
          
          <div className="timeline-item">
            <div className="timeline-content">
              <div className="timeline-number">4</div>
              <div className="timeline-dot"></div>
              <h3 className="timeline-title">Launch & Support</h3>
              <p className="timeline-description">We deploy your solution with precision and provide ongoing support to ensure continued success and growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM CAPABILITIES & LIVE PIPELINE */}
      <section className="platform-section">
        <div className="platform-inner">
          <div className="live-pipeline">
            <h4>Live build pipeline</h4>
            <ul>
              <li>🎯 Requirements mapped — AI extracted 24 user stories ✓</li>
              <li>🎨 Design system generated — 48 components scaffolded ✓</li>
              <li>🔧 Backend API built — 12 endpoints, tested & documented ✓</li>
              <li>🤖 AI layer training — Fine-tuning on client data…</li>
              <li>🚀 Production deploy — Scheduled for Friday</li>
            </ul>
          </div>

          <div className="platform-capabilities">
            <h4>Platform capabilities</h4>
            <div className="platform-grid">
              <div className="pcard">
                <div className="pcard-icon">⚡</div>
                <div className="pcard-content"><div>AI Code Generation</div><small>LLM-assisted coding, boilerplate elimination, and intelligent refactors.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">🔍</div>
                <div className="pcard-content"><div>Semantic Search</div><small>Vector search that understands intent and context across datasets.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">🔄</div>
                <div className="pcard-content"><div>Auto CI/CD</div><small>Preview deployments, automated testing and safe rollbacks.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">🛡️</div>
                <div className="pcard-content"><div>Security First</div><small>SOC 2 minded practices, automated scans and hardened infra.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">📈</div>
                <div className="pcard-content"><div>Predictive Analytics</div><small>ML models to forecast trends and detect anomalies automatically.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">🌐</div>
                <div className="pcard-content"><div>Global Edge Network</div><small>Deploy globally for sub-50ms latency across regions.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">💬</div>
                <div className="pcard-content"><div>LLM Integration</div><small>Unified API for OpenAI, Anthropic, Gemini or self-hosted models.</small></div>
              </div>

              <div className="pcard">
                <div className="pcard-icon">📦</div>
                <div className="pcard-content"><div>Multi-tenant Architecture</div><small>SaaS-ready isolation, custom branding and per-tenant AI layers.</small></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="tech-stack">
        <div className="section-head center">
          <div className="section-label" style={{ color: '#0284c7' }}>Technologies</div>
          <h2 className="section-title"><span style={{ color: '#0f172a' }}>We Work With Cutting-Edge Technologies</span></h2>
          <p className="section-sub">Leveraging the best tools to build powerful, scalable solutions</p>
        </div>
        
        <div className="tech-grid">
          <div className="tech-item">
            <span className="tech-icon">⚛️</span>
            <span className="tech-name">React</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">🟨</span>
            <span className="tech-name">JavaScript</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">🐍</span>
            <span className="tech-name">Python</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">📱</span>
            <span className="tech-name">React Native</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">🎨</span>
            <span className="tech-name">UI/UX Design</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">🤖</span>
            <span className="tech-name">AI/ML</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">☁️</span>
            <span className="tech-name">Cloud</span>
          </div>
          <div className="tech-item">
            <span className="tech-icon">🔒</span>
            <span className="tech-name">Security</span>
          </div>
        </div>
      </section>

      {/* PEOPLE ALSO ASK SECTION */}
      <section className="people-also-ask-section">
        <div className="section-head center">
          <div className="section-label">People Also Ask</div>
          <h2 className="section-title"><span style={{ color: '#0f172a' }}>Common Questions About Our Services</span></h2>
          <p className="section-sub">Quick answers to the most frequently searched questions about our company and services</p>
        </div>
        
        <div className="paa-container">
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What is Deodha?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha is an AI Digital Engineering company that helps established businesses build scalable revenue systems using artificial intelligence, automation, and custom software. We specialize in AI-powered web applications, workflow automation, CRM systems, mobile app development, AI chatbots, data analytics dashboards, and API integration services.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What does Deodha specialize in?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha specializes in AI Digital Engineering, helping businesses increase revenue through AI automation, intelligent software, digital transformation, custom platforms, workflow automation, CRM systems, enterprise applications, and scalable revenue systems. We focus on measurable business outcomes and practical AI implementation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Why choose Deodha?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha stands out through our AI-first approach, rapid development cycles (40% faster launch time), and focus on measurable business outcomes. With 150+ projects delivered and 98% client satisfaction, we combine cutting-edge technology with practical business solutions. Our Bihar roots give us unique perspective into emerging markets while serving global enterprise clients.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Who founded Deodha?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha was founded and is led by CEO Manish Deodha, who brings extensive expertise in digital engineering and AI automation. Under his leadership, the company has achieved remarkable growth, reaching a valuation of ₹54 lakhs in just 6 months.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Where is Deodha located?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha is headquartered in Bihar, India, serving clients across India and globally while maintaining strong roots in Bihar's growing tech ecosystem and contributing to the region's digital transformation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Is Deodha an AI company?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha is an AI Digital Engineering company that integrates artificial intelligence into custom software solutions. We build AI agents, chatbots, automation systems, and intelligent applications that help businesses automate operations and increase revenue.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Is Deodha a software development company?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha is a full-stack software development company specializing in AI-powered solutions. We build custom web applications, mobile apps, enterprise software, CRM systems, and SaaS platforms with integrated AI capabilities.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How does Deodha help businesses?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha helps businesses increase revenue through AI automation, intelligent software development, digital transformation, workflow optimization, and custom platform development. We focus on building scalable systems that drive measurable business outcomes and operational efficiency.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha work globally?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha serves clients globally while being headquartered in Bihar, India. We work with businesses across multiple time zones and industries, delivering enterprise-grade solutions with remote collaboration capabilities.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What AI services does Deodha provide?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha provides comprehensive AI services including AI agent development, chatbot building, generative AI applications, machine learning integration, natural language processing, computer vision, predictive analytics, and AI workflow automation tailored to business needs.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha build AI agents?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha specializes in building custom AI agents that can automate tasks, handle customer interactions, process data, and integrate with existing business systems. Our AI agents are trained on your specific business data for maximum effectiveness.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build custom AI software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds custom AI software solutions tailored to your specific business requirements. From intelligent automation systems to AI-powered applications, we develop solutions that integrate seamlessly with your existing infrastructure.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can AI automate my business?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, AI can significantly automate business operations including customer service, data processing, lead generation, sales workflows, reporting, and decision-making processes. Deodha helps identify automation opportunities and implement AI solutions that deliver measurable ROI.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How much does AI development cost?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>AI development costs vary based on complexity, scope, and requirements. Simple AI integrations start from ₹1-2 lakhs, while comprehensive AI systems can range from ₹5-20 lakhs or more. We provide detailed quotes after understanding your specific needs and expected outcomes.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What industries does Deodha serve?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha serves multiple industries including real estate, fintech, education, hospitality, healthcare, manufacturing, SaaS, and enterprise businesses. Our experience spans from CRM systems for property management to AI-powered educational tools and financial automation systems.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha integrate AI into existing software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha specializes in integrating AI capabilities into existing software systems. We can add intelligent features to your current applications, enhance workflows with AI automation, and ensure seamless integration without disrupting your operations.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha develop Generative AI applications?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha develops Generative AI applications using leading models like GPT, Claude, and Gemini. We build custom solutions for content generation, code assistance, creative applications, and business-specific generative AI tools.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build AI chatbots?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds custom AI chatbots for customer service, sales, internal operations, and specialized business functions. Our chatbots are trained on your data and integrated with your systems for intelligent, context-aware conversations.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can AI increase business revenue?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, AI can significantly increase business revenue through improved lead generation, higher conversion rates, personalized customer experiences, optimized pricing, automated sales funnels, and data-driven decision making. Our clients have seen revenue increases of 30-40% through AI implementation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What is digital engineering?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Digital engineering is the practice of designing, building, and integrating digital solutions using modern technologies, methodologies, and best practices. It encompasses software development, cloud architecture, AI integration, and system modernization to create scalable, efficient digital products.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What is AI digital engineering?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>AI digital engineering combines traditional software engineering with artificial intelligence capabilities. It involves building intelligent systems that can learn, adapt, and automate processes while maintaining the robustness and scalability of engineered solutions.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How does digital engineering improve business?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Digital engineering improves business by creating scalable systems, reducing operational costs, enabling automation, improving customer experiences, facilitating data-driven decisions, and providing competitive advantages through modern technology adoption.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Why is digital transformation important?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Digital transformation is crucial for staying competitive, improving efficiency, meeting customer expectations, enabling data-driven decisions, reducing costs, and creating new revenue streams. It helps businesses adapt to market changes and leverage modern technology for growth.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How can Deodha modernize legacy software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha modernizes legacy software through cloud migration, UI/UX updates, architecture refactoring, database optimization, API integration, and adding modern features like AI capabilities. We ensure minimal disruption while significantly improving performance and functionality.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What technologies does Deodha use?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha works with cutting-edge technologies including React, JavaScript, Python, React Native for mobile development, and modern AI/ML frameworks. We specialize in cloud-native architectures, UI/UX design, security-first development, and integration with leading AI platforms like OpenAI, Anthropic, and Gemini.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build SaaS platforms?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha specializes in building SaaS platforms with multi-tenant architecture, subscription management, user authentication, scalable databases, and integrated payment systems. We help businesses launch and scale their SaaS products efficiently.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha migrate applications to the cloud?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha provides cloud migration services including assessment, planning, migration execution, and optimization. We work with major cloud providers like AWS, Google Cloud, and Azure to ensure secure, scalable, and cost-effective cloud deployments.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What is a revenue system?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>A revenue system is an integrated technology stack that helps businesses generate, capture, and optimize revenue. It includes lead generation, CRM automation, sales funnels, payment processing, customer retention, and analytics - all working together to maximize revenue growth.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How can automation increase sales?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Automation increases sales by speeding up lead response times, nurturing leads automatically, qualifying prospects, scheduling follow-ups, personalizing communications, and providing sales teams with better insights. This results in higher conversion rates and more closed deals.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How does Deodha build revenue systems?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Deodha builds revenue systems by integrating CRM automation, AI-powered lead generation, sales funnel optimization, payment processing, customer retention tools, and analytics dashboards. We create end-to-end systems that capture and maximize revenue opportunities.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can AI increase conversion rates?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, AI can significantly increase conversion rates through personalized recommendations, intelligent lead scoring, automated follow-ups, predictive analytics, chatbot assistance, and optimized user experiences. Our clients typically see 25-35% improvement in conversion rates with AI implementation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How can CRM automation improve revenue?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>CRM automation improves revenue by ensuring no leads fall through cracks, automating follow-ups, providing sales insights, tracking customer interactions, personalizing communications, and enabling data-driven sales strategies. This results in higher conversion rates and increased customer lifetime value.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha automate sales funnels?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds automated sales funnels that capture leads, nurture prospects automatically, qualify opportunities, schedule meetings, and track conversions. Our AI-powered funnels optimize each stage for maximum conversion and revenue generation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha build customer acquisition systems?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds comprehensive customer acquisition systems including landing pages, lead capture forms, marketing automation, AI-powered lead scoring, and integration with sales systems. We create end-to-end solutions that attract and convert customers efficiently.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How do AI workflows reduce costs?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>AI workflows reduce costs by automating repetitive tasks, reducing manual labor, minimizing errors, optimizing resource allocation, improving decision-making, and increasing operational efficiency. Businesses typically see 30-50% reduction in operational costs with AI workflow automation.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What ROI can businesses expect?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>ROI varies by project, but our clients typically see 3-5x return on investment within 12-18 months. Benefits include increased revenue (30-40%), reduced operational costs (30-50%), improved efficiency (40-60%), and competitive advantages. We provide detailed ROI projections during project planning.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build websites?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds modern, responsive websites with integrated AI capabilities. From simple landing pages to complex web applications, we create sites that are optimized for performance, SEO, and user experience while incorporating intelligent features.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build mobile apps?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds cross-platform mobile applications using React Native and other modern frameworks. We create iOS and Android apps with AI features, real-time synchronization, offline capabilities, and seamless integration with backend systems.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha develop enterprise software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha specializes in enterprise software development including ERP systems, business intelligence platforms, collaboration tools, and custom enterprise applications. We build scalable, secure, and integrated solutions for large organizations.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build CRM systems?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha builds custom CRM systems tailored to your business processes. Our CRMs include AI-powered features like lead scoring, automated follow-ups, predictive analytics, and integration with other business systems for comprehensive customer relationship management.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha build ERP software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha develops custom ERP software that integrates business processes including inventory management, accounting, HR, and operations. Our ERPs are designed for scalability, security, and seamless integration with existing systems.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha provide UI/UX design?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha provides comprehensive UI/UX design services including user research, wireframing, prototyping, visual design, and usability testing. We create intuitive, beautiful interfaces that enhance user experience and drive engagement.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can Deodha redesign existing software?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha redesigns existing software to improve UX, modernize interfaces, add new features, optimize performance, and integrate AI capabilities. We ensure minimal disruption while significantly enhancing functionality and user experience.</p>
            </div>
          </div>
          
          <div className="paa-item">
            <div className="paa-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Does Deodha provide maintenance?</span>
              <span className="paa-arrow">▼</span>
            </div>
            <div className="paa-answer">
              <p>Yes, Deodha provides comprehensive maintenance and support services including updates, security patches, performance optimization, bug fixes, and feature enhancements. We offer flexible support packages to ensure your software continues to perform optimally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq-section">
        <div className="section-head center">
          <div className="section-label">Questions</div>
          <h2 className="section-title"><span style={{ color: '#0f172a' }}>Frequently Asked Questions</span></h2>
          <p className="section-sub">Everything you need to know about working with us</p>
        </div>
        
        <div className="faq-container">
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How long does a typical project take?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while complex web applications can take 2-3 months. We'll provide a detailed timeline during the planning phase.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What's your pricing structure?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>We offer flexible pricing models including fixed-price projects, hourly rates, and retainer agreements. Pricing depends on project complexity, timeline, and specific requirements. Contact us for a custom quote.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Do you provide ongoing support?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Yes! We offer comprehensive maintenance and support packages to ensure your digital products continue to perform optimally. This includes updates, security patches, and technical support.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Can you work with our existing team?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Absolutely! We have extensive experience collaborating with in-house teams. We can seamlessly integrate with your existing processes and provide additional expertise where needed.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>Where is Deodha located and who founded the company?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Deodha is founded and led by CEO Manish Deodha, with headquarters in Bihar, India. The company has achieved remarkable growth, reaching a valuation of ₹54 lakhs in just 6 months. We serve clients across India and internationally while maintaining our commitment to Bihar's development.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>What industries does Deodha specialize in?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Deodha specializes in multiple industries including real estate, fintech, education, hospitality, and SaaS platforms. Our experience spans from CRM systems for property management to AI-powered educational tools, making us versatile partners for diverse business needs.</p>
            </div>
          </div>
          
          <div className="faq-item">
            <div className="faq-question" onClick={(e) => toggleFAQ(e.currentTarget)}>
              <span>How can I get started with Deodha for my project?</span>
              <span className="faq-arrow">▼</span>
            </div>
            <div className="faq-answer">
              <p>Getting started is easy! Simply book a demo through our website or contact us directly. We'll schedule a consultation to understand your requirements, provide a detailed proposal, and begin the development process. Our team ensures smooth onboarding and clear communication throughout.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GET STARTED (separate stacked section) */}
      <section className="get-started-section">
        <div className="get-started-container">
          <div className="section-label">Get Started</div>
          <h2 className="section-title">Ready to build something amazing?</h2>
          <p className="section-sub">Let's discuss your project and create a custom solution that drives real results for your business.</p>
          <div className="enquiry-features">
            <div className="enquiry-feature">
              <div className="enquiry-feature-icon">⚡</div>
              <div className="enquiry-feature-text">
                <h4>Fast turnaround</h4>
                <p>From concept to launch in weeks, not months</p>
              </div>
            </div>
            <div className="enquiry-feature">
              <div className="enquiry-feature-icon">🎯</div>
              <div className="enquiry-feature-text">
                <h4>Results-focused</h4>
                <p>Every project is designed to deliver measurable ROI</p>
              </div>
            </div>
            <div className="enquiry-feature">
              <div className="enquiry-feature-icon">🤝</div>
              <div className="enquiry-feature-text">
                <h4>Full transparency</h4>
                <p>Regular updates and direct communication throughout</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="what-we-build">
        <div className="section-head center">
          <div className="section-label">What We Build</div>
          <h2 className="section-title"><span style={{ color: '#0f172a' }}>End-to-end AI-powered digital solutions.</span></h2>
          <p className="section-sub">From concept to deployment — we blend design, engineering, and AI automation into products that grow with your business.</p>
        </div>

        <div className="wwb-grid">
          <div className="wwb-card">
            <div className="wwb-icon">🤖</div>
            <h4>AI-Powered Web Apps</h4>
            <p>Custom web applications with intelligent search, recommendations, automation, and chat interfaces.</p>
            <Link href="/products" className="fc-link">Explore →</Link>
          </div>

          <div className="wwb-card">
            <div className="wwb-icon">⚙️</div>
            <h4>Workflow Automation</h4>
            <p>Automate data flows, approvals, reporting, and operations so your team focuses on what matters.</p>
            <Link href="/solutions" className="fc-link">Explore →</Link>
          </div>

          <div className="wwb-card">
            <div className="wwb-icon">📱</div>
            <h4>Smart Mobile Apps</h4>
            <p>Cross-platform mobile experiences with on-device AI, real-time sync, and intelligent notifications.</p>
            <Link href="/products" className="fc-link">Explore →</Link>
          </div>

          <div className="wwb-card">
            <div className="wwb-icon">🧠</div>
            <h4>AI Chatbots & Agents</h4>
            <p>Conversational agents and copilots trained on your data for support, sales, and internal tools.</p>
            <Link href="/solutions" className="fc-link">Explore →</Link>
          </div>

          <div className="wwb-card">
            <div className="wwb-icon">📊</div>
            <h4>Data & Analytics Dashboards</h4>
            <p>Interactive dashboards with AI insights, anomaly detection, and natural language querying.</p>
            <Link href="/products" className="fc-link">Explore →</Link>
          </div>

          <div className="wwb-card">
            <div className="wwb-icon">🔗</div>
            <h4>API & Integration Services</h4>
            <p>Connect tools and data with robust APIs, webhooks and AI middleware to keep everything in sync.</p>
            <Link href="/services" className="fc-link">Explore →</Link>
          </div>
        </div>

        {/* process & platform moved to dedicated sections below for clarity */}
      </section>

      {/* ENQUIRY FORM (stacked below Get Started) */}
      {/* TESTIMONIALS */}
      <section className="testimonials">
    <div className="section-head center">
      <div className="section-label">What Clients Say</div>
      <h2 className="section-title"><span style={{ color: '#0f172a' }}>Trusted by enterprise teams</span></h2>
      <p className="section-sub">Work that moves the needle — stories from product leaders and ops teams.</p>
    </div>

    <div className="testimonials-grid">
      <div className="testimonial-card">
        <div className="testimonial-quote">“Deodha transformed our CRM and automated lead routing — resulting in a 38% increase in qualified pipeline within three months.”</div>
        <div className="testimonial-author">
          <div className="testimonial-avatar">AB</div>
          <div>
            <div style={{ fontWeight: 800 }}>Amrita Bose</div>
            <div className="testimonial-meta">SVP Product — Aawaas Real Estate</div>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div className="testimonial-quote">“Their AI-driven analytics surfaced actionable opportunities we previously missed. The team is fast, pragmatic, and collaborative.”</div>
        <div className="testimonial-author">
          <div className="testimonial-avatar">RK</div>
          <div>
            <div style={{ fontWeight: 800 }}>Rohan Kapoor</div>
            <div className="testimonial-meta">Head of Analytics — Bass Lake</div>
          </div>
        </div>
      </div>

      <div className="testimonial-card">
        <div className="testimonial-quote">“Enterprise-grade delivery and excellent communication — Deodha helped us ship a new booking flow end-to-end in weeks.”</div>
        <div className="testimonial-author">
          <div className="testimonial-avatar">MS</div>
          <div>
            <div style={{ fontWeight: 800 }}>Maya Singh</div>
            <div className="testimonial-meta">Director Ops — Courtyard Hotels</div>
          </div>
        </div>
      </div>
    </div>
  </section>

      {/* Footer moved to global layout */}
      
      {/* Structured Data for SEO */}
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What services does Deodha provide for businesses?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deodha provides comprehensive digital engineering services including AI-powered web applications, workflow automation, CRM systems, mobile app development, AI chatbots, data analytics dashboards, and API integration services. We specialize in building enterprise-grade solutions that help businesses scale and automate their operations."
                }
              },
              {
                "@type": "Question",
                "name": "Who is the CEO of Deodha and where is the company located?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deodha is led by CEO Manish Deodha and is headquartered in Bihar, India. The company has grown significantly under his leadership, achieving a valuation of ₹54 lakhs in the last 6 months. Our team serves clients globally while maintaining strong roots in Bihar's growing tech ecosystem."
                }
              },
              {
                "@type": "Question",
                "name": "How much does it cost to develop a custom web application with Deodha?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Custom web application development costs vary based on project complexity, features, and timeline. Simple websites start from ₹50,000, while complex enterprise applications can range from ₹2-10 lakhs or more. We provide detailed quotes after understanding your specific requirements."
                }
              },
              {
                "@type": "Question",
                "name": "What makes Deodha different from other web development companies?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deodha stands out through our AI-first approach, rapid development cycles (40% faster launch time), and focus on measurable business outcomes. With 150+ projects delivered and 98% client satisfaction, we combine cutting-edge technology with practical business solutions."
                }
              },
              {
                "@type": "Question",
                "name": "How long does a typical project take?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Project timelines vary based on complexity and scope. A simple website might take 2-4 weeks, while complex web applications can take 2-3 months. We'll provide a detailed timeline during the planning phase."
                }
              },
              {
                "@type": "Question",
                "name": "Where is Deodha located and who founded the company?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deodha is founded and led by CEO Manish Deodha, with headquarters in Bihar, India. The company has achieved remarkable growth, reaching a valuation of ₹54 lakhs in just 6 months."
                }
              },
              {
                "@type": "Question",
                "name": "What industries does Deodha specialize in?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Deodha specializes in multiple industries including real estate, fintech, education, hospitality, and SaaS platforms. Our experience spans from CRM systems for property management to AI-powered educational tools."
                }
              }
            ]
          })
        }}
      />
      
      {/* Organization Structured Data */}
      <Script
        id="organization-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Deodha",
            "url": "https://deodha.com",
            "logo": "https://deodha.com/logo.png",
            "description": "AI-powered digital engineering and CRM systems company building enterprise-grade solutions for businesses.",
            "founder": {
              "@type": "Person",
              "name": "Manish Deodha"
            },
            "ceo": {
              "@type": "Person",
              "name": "Manish Deodha"
            },
            "address": {
              "@type": "PostalAddress",
              "addressRegion": "Bihar",
              "addressCountry": "India"
            },
            "sameAs": []
          })
        }}
      />
    </div>
  )
}