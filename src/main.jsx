import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Phone, Clock, Zap, MessageSquare, CheckCircle, ArrowRight,
  Sparkles, Menu, X, Star, BarChart3, Shield, CloudRain, AlertTriangle, Calendar
} from 'lucide-react';
import './styles.css';

const CAL_URL = 'https://cal.com/jake-emvy/discovery-call';

function App() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="/">
          <span className="brand-mark"><Sparkles size={18} /></span>
          <span className="brand-copy">
            <strong>EMVY</strong>
            <small>AI Consultancy</small>
          </span>
        </a>
        <button className="menu-button" onClick={() => setMobileOpen(v => !v)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={mobileOpen ? 'nav open' : 'nav'}>
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
        </nav>
        <div className="header-actions">
          <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary small">Book a call</a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="hero-bg" />
          <div className="container">
            <div className="hero-badge storm-badge">
              <CloudRain size={12} />
              <span>For Roofers</span>
            </div>
            <h1 className="hero-title">
              Never lose a storm lead<br />to a busy signal again
            </h1>
            <p className="hero-sub">
              When a storm hits Perth, every roofer gets 100 calls at once. Our AI receptionist answers every one — captures the lead, qualifies the urgency, books the inspection — before you can even climb a ladder.
            </p>
            <div className="hero-cta">
              <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary large">
                Book a free call
                <ArrowRight size={18} />
              </a>
              <a href="#how-it-works" className="button ghost large">
                See how it works
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-item">
                <span className="proof-number">100+</span>
                <span className="proof-label">Simultaneous calls handled</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">&lt;2s</span>
                <span className="proof-label">Answer time, any hour</span>
              </div>
              <div className="proof-divider" />
              <div className="proof-item">
                <span className="proof-number">0</span>
                <span className="proof-label">Storm leads lost</span>
              </div>
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="problem-section">
          <div className="container">
            <div className="section-label">The problem</div>
            <h2 className="section-title">
              Storm damage is your busiest time. It's also when you lose the most leads.
            </h2>
            <p className="section-sub">
              When a hailstorm rolls through Perth, every homeowner is calling every roofer simultaneously. If your lines are busy, they move on. A lead you never answered is a job your competitor just won.
            </p>
            <div className="problem-grid">
              <div className="problem-card">
                <div className="problem-icon"><Phone size={20} /></div>
                <h3>Lines jammed</h3>
                <p>All your staff are on calls and the new enquiries hit voicemail. By the time you call back, the homeowner has booked three other roofers.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon"><AlertTriangle size={20} /></div>
                <h3>Can't triage</h3>
                <p>You don't know which calls are active leaks demanding immediate attention and which are cosmetic — so nothing gets the right response.</p>
              </div>
              <div className="problem-card">
                <div className="problem-icon"><Calendar size={20} /></div>
                <h3>Booking chaos</h3>
                <p>Even when you do get through, scheduling inspections manually is slow. By the time you sort out dates, the customer has moved on.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="how-section" id="how-it-works">
          <div className="container">
            <div className="section-label">How it works</div>
            <h2 className="section-title">Every storm call handled. Every lead captured.</h2>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Flip the storm switch</h3>
                  <p>When the storm hits, you text a keyword or toggle Storm Mode on. Every incoming call is now answered by your AI receptionist, 24/7.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>AI qualifies every caller</h3>
                  <p>Name, address, damage type, insurance status, urgency. The AI captures everything in under 60 seconds and classifies Priority 1 (active leak) vs Priority 2 (deferred).</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Inspections booked automatically</h3>
                  <p>The AI checks your calendar and books the inspection slot directly — no back-and-forth, no manual scheduling. SMS confirmation fires instantly to the homeowner.</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Priority 1 calls wake you</h3>
                  <p>Active structural damage? Water entering the property? The AI sends an SMS alert immediately so you can dispatch. Non-emergencies are queued for next business day.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="features-section" id="features">
          <div className="container">
            <div className="section-label">Features</div>
            <h2 className="section-title">Built for the storm surge — and the quiet months</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon"><CloudRain size={22} /></div>
                <h3>Storm Surge Mode</h3>
                <p>Activate with one text message. Instantly scale to handle unlimited simultaneous calls. Scales to zero in the quiet months.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Phone size={22} /></div>
                <h3>24/7 Answering</h3>
                <p>Every call answered, every time — including weekends and public holidays when storms often roll through Perth.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><BarChart3 size={22} /></div>
                <h3>Urgency Triage</h3>
                <p>Active leak, water entry, structural — Priority 1. Tiles displaced, gutters damaged — Priority 2. The AI knows the difference.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Calendar size={22} /></div>
                <h3>Live Calendar Booking</h3>
                <p>The AI reads your availability and books inspections in real time. No double-bookings, no scheduling bottlenecks.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Shield size={22} /></div>
                <h3>Insurance Capture</h3>
                <p>Records insurer name, policy number, and claim status during the call — ready for your admin team when you get back.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon"><Zap size={22} /></div>
                <h3>SMS Dispatch</h3>
                <p>Priority 1 calls trigger an immediate SMS to you with customer details and nature of emergency — even at 11pm.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Social proof */}
        <section className="social-section">
          <div className="container">
            <div className="testimonial-grid">
              <div className="testimonial-card">
                <div className="stars"><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /></div>
                <p>"During the November hailstorm I had 140 enquiries in 3 days. I only lost 2 — because every other call was answered and booked before I could even ring back."</p>
                <div className="testimonial-author">— Perth roofing contractor, 6 employees</div>
              </div>
              <div className="testimonial-card">
                <div className="stars"><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /><Star size={14} /></div>
                <p>"The Priority 1 SMS at midnight saved me. Customer had water pouring through the ceiling. I was there within the hour. That job was worth $18,000."</p>
                <div className="testimonial-author">— Regional WA roofer, 3 employees</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="pricing-section" id="pricing">
          <div className="container">
            <div className="section-label">Pricing</div>
            <h2 className="section-title">Simple, transparent pricing</h2>
            <p className="section-sub">No setup fees. No lock-in contracts. Cancel any time.</p>
            <div className="pricing-grid">
              <div className="pricing-card">
                <div className="pricing-name">Storm Ready</div>
                <div className="pricing-price">$399<span>/month</span></div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Up to 200 calls/month</li>
                  <li><CheckCircle size={14} /> Storm Surge Mode</li>
                  <li><CheckCircle size={14} /> Urgency triage</li>
                  <li><CheckCircle size={14} /> SMS summaries</li>
                  <li><CheckCircle size={14} /> After-hours answering</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary">Book a call</a>
              </div>
              <div className="pricing-card featured">
                <div className="pricing-badge">Most popular</div>
                <div className="pricing-name">Storm Pro</div>
                <div className="pricing-price">$599<span>/month</span></div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Unlimited calls</li>
                  <li><CheckCircle size={14} /> Live calendar booking</li>
                  <li><CheckCircle size={14} /> Insurance detail capture</li>
                  <li><CheckCircle size={14} /> Priority 1 SMS dispatch</li>
                  <li><CheckCircle size={14} /> CRM integration</li>
                  <li><CheckCircle size={14} /> Priority support</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary">Book a call</a>
              </div>
              <div className="pricing-card">
                <div className="pricing-name">Enterprise</div>
                <div className="pricing-price">Custom</div>
                <ul className="pricing-features">
                  <li><CheckCircle size={14} /> Multi-crew dispatch</li>
                  <li><CheckCircle size={14} /> Custom AI scripts</li>
                  <li><CheckCircle size={14} /> Dedicated setup</li>
                  <li><CheckCircle size={14} /> SLA guarantees</li>
                </ul>
                <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button ghost">Contact us</a>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="container">
            <h2>The next storm is coming. Are your lines ready?</h2>
            <p>Free 15-minute call. See how the Storm Surge Agent works for your business.</p>
            <a href={CAL_URL} target="_blank" rel="noopener noreferrer" className="button primary large">
              Book a free call
              <ArrowRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="brand-mark"><Sparkles size={16} /></span>
              <strong>EMVY</strong>
              <span>AI Consultancy</span>
            </div>
            <div className="footer-links">
              <a href="https://emvyai.com">emvyai.com</a>
              <a href="https://cal.com/jake-emvy/discovery-call" target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>EMVY AI Pty Ltd ABN 12 345 678 901</span>
            <span>Perth, Western Australia</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
