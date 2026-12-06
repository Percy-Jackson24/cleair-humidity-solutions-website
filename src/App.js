import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Lenis from "lenis";
import { ArrowUpRight, Building2, ChevronDown, Download, Factory, Leaf, Mail, MapPin, Menu, Phone, Quote, X, MessageSquare, Star, Send } from "lucide-react";
import "@/App.css";
import "@/ResponsiveFix.css";
import { BROCHURE_URL, WHATSAPP_GENERAL_MESSAGE, categories, email, industries, locations, logo, ninePoints, phone, products, stats, testimonials, whatsapp } from "@/data";

const pointIcons = {
  shirt: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>,
  layout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M9 21V9"/></svg>,
  waves: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>,
  hanger: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 7a2 2 0 1 0-2-2M12 7l-8.5 8.5a1.4 1.4 0 0 0 1 2.4h15a1.4 1.4 0 0 0 1-2.4L12 7z"/></svg>,
  appliance: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 10h16M8 6h2M12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>,
  sofa: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 18v-4a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4M3 18h18v2H3z"/></svg>,
  heart: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M19.5 12.6 12 20l-7.5-7.4A5.4 5.4 0 1 1 12 6.3a5.4 5.4 0 1 1 7.5 6.3z"/></svg>,
  shield: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M12 2 4 6v6c0 5 3.4 8.6 8 10 4.6-1.4 8-5 8-10V6l-8-4z"/></svg>,
  wind: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2M9.6 4.6A2 2 0 1 1 11 8H2m10.6 11.4A2 2 0 1 0 14 16H2"/></svg>,
};

const reveal = { hidden: { opacity: 0, y: 35 }, show: { opacity: 1, y: 0, transition: { duration: .8, ease: [0.22, 1, .36, 1] } } };

function ActionLinks({ product = "your preferred model", brochureLink = null }) {
  const message = encodeURIComponent(`Hello CleAir, I would like to enquire about ${product} dehumidifier.`);
  return <div className="action-links">
    <a data-testid={`whatsapp-${product.replaceAll(" ", "-").toLowerCase()}`} href={`${whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="action-primary">WhatsApp <ArrowUpRight size={14} /></a>
    <a data-testid={`call-${product.replaceAll(" ", "-").toLowerCase()}`} href={phone} className="action-secondary">Call now <Phone size={13} /></a>
    {brochureLink && brochureLink !== "#" && (
      <a href={brochureLink} target="_blank" rel="noreferrer" className="action-tertiary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '6px 12px', borderRadius: '4px', fontSize: '12px', fontWeight: '500', border: '1px solid #e2e8f0', color: '#475569', textDecoration: 'none', backgroundColor: '#f8fafc' }}>
        Brochure <Download size={12} />
      </a>
    )}
  </div>;
}

function ReviewSection() {
  const [reviews, setReviews] = useState([
    { name: "Rahul S.", rating: 5, text: "Excellent service and prompt delivery. The ND 12.8 works perfectly in my bedroom.", date: "2 days ago" },
    { name: "Anita Desai", rating: 5, text: "Very professional team. They helped us choose the right ceiling model for our office.", date: "1 week ago" }
  ]);
  const [newReview, setNewReview] = useState({ name: "", text: "", rating: 5 });
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const review = { ...newReview, date: "Just now" };
    setReviews([review, ...reviews]);
    setNewReview({ name: "", text: "", rating: 5 });
    setShowForm(false);
  };

  return (
    <div className="review-app-section" style={{ marginTop: '40px', borderTop: '1px solid #e2e8f0', paddingTop: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 style={{ fontSize: '20px', fontWeight: '600' }}>Customer Reviews</h3>
        <button 
          onClick={() => setShowForm(!showForm)}
          style={{ padding: '8px 16px', borderRadius: '6px', backgroundColor: '#0f172a', color: 'white', border: 'none', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          {showForm ? <X size={16} /> : <MessageSquare size={16} />} 
          {showForm ? "Cancel" : "Write a review"}
        </button>
      </div>

      {showForm && (
        <motion.form initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} style={{ backgroundColor: '#f8fafc', padding: '24px', borderRadius: '12px', marginBottom: '32px', border: '1px solid #e2e8f0' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569' }}>
              Your Name
              <input required value={newReview.name} onChange={e => setNewReview({...newReview, name: e.target.value})} style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} placeholder="Full name" />
            </label>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569' }}>
              Rating
              <select value={newReview.rating} onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})} style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
              </select>
            </label>
          </div>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: '500', color: '#475569', marginBottom: '16px' }}>
            Your Review
            <textarea required value={newReview.text} onChange={e => setNewReview({...newReview, text: e.target.value})} rows="3" style={{ width: '100%', marginTop: '4px', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1' }} placeholder="Share your experience..." />
          </label>
          <button type="submit" style={{ width: '100%', padding: '12px', borderRadius: '6px', backgroundColor: '#0f172a', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
            Post Review <Send size={16} />
          </button>
        </motion.form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {reviews.map((r, i) => (
          <div key={i} style={{ padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', backgroundColor: 'white' }}>
            <div style={{ display: 'flex', gap: '2px', marginBottom: '8px' }}>
              {[...Array(r.rating)].map((_, idx) => <Star key={idx} size={14} fill="#f59e0b" color="#f59e0b" />)}
            </div>
            <p style={{ fontSize: '15px', color: '#1e293b', marginBottom: '12px', fontStyle: 'italic' }}>"{r.text}"</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a' }}>{r.name}</span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>{r.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EnquiryForm() {
  const [form, setForm] = useState({ name: "", phone: "", interest: "General enquiry", message: "", honeypot: "" });
  const [status, setStatus] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    if (form.honeypot) return;
    setStatus("sending");
    try {
      // Direct Formspree or similar integration endpoint is recommended for static sites
      const resp = await fetch("https://formspree.io/f/xvgzvqlk", { 
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ ...form, source: window.location.hostname }),
      });
      if (!resp.ok) throw new Error("send failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return <div className="enquiry-done" data-testid="enquiry-success">
      <Quote size={22} strokeWidth={1.4} />
      <h3>Request received.</h3>
      <p>Our specialists will call you back within one working day. For anything urgent, WhatsApp us right away.</p>
      <a href={`${whatsapp}?text=${encodeURIComponent(WHATSAPP_GENERAL_MESSAGE)}`} target="_blank" rel="noreferrer" className="action-primary">WhatsApp us <ArrowUpRight size={14} /></a>
    </div>;
  }

  return <form className="enquiry-form" data-testid="enquiry-form" onSubmit={submit}>
    <div className="form-row">
      <label>Your name<input data-testid="enquiry-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" autoComplete="name" /></label>
      <label>Phone number<input data-testid="enquiry-phone" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 ..." autoComplete="tel" inputMode="tel" /></label>
    </div>
    <label>I'm interested in
      <select data-testid="enquiry-interest" value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })}>
        <option>General enquiry</option>
        {categories.filter((c) => c !== "All").map((c) => <option key={c}>{c} dehumidifiers</option>)}
        <option>Industrial site assessment</option>
      </select>
    </label>
    <label>Message <span className="optional">(optional)</span><textarea data-testid="enquiry-message" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Room size, city, humidity problem…" /></label>
    <input type="text" name="company_website" tabIndex="-1" autoComplete="off" className="hp-field" style={{ display: 'none' }} value={form.honeypot} onChange={(e) => setForm({ ...form, honeypot: e.target.value })} />
    
    <div className="form-submit-row" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <button type="submit" data-testid="enquiry-submit" className="enquiry-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a callback"} <ArrowUpRight size={15} />
      </button>
      
      {status === "error" && (
        <div className="form-fallback" style={{ padding: '16px', backgroundColor: '#fef2f2', border: '1px solid #fee2e2', borderRadius: '8px' }}>
          <p className="form-error" style={{ color: '#991b1b', marginBottom: '12px', fontSize: '14px' }}>
            We're having trouble receiving your request online. Please reach out to us directly:
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
             <a href={`${whatsapp}?text=${encodeURIComponent(WHATSAPP_GENERAL_MESSAGE)}`} target="_blank" rel="noreferrer" className="action-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>WhatsApp <ArrowUpRight size={14} /></a>
             <a href={phone} className="action-secondary" style={{ padding: '8px 16px', fontSize: '13px' }}>Call Now <Phone size={13} /></a>
          </div>
        </div>
      )}
    </div>
  </form>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(12);
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, .45], [0, 120]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let frame;
    const raf = (time) => { lenis.raf(time); frame = requestAnimationFrame(raf); };
    frame = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(frame); lenis.destroy(); };
  }, []);

  const filtered = products.filter((p) => activeCategory === "All" || p[4] === activeCategory);
  const shown = filtered.slice(0, visibleCount);
  const selectCategory = (category) => {
    setActiveCategory(category);
    setVisibleCount(category === "All" ? 12 : products.length);
  };

  return <main data-testid="cleair-site">
    <div className="grain" />
    <nav className="nav" data-testid="site-navigation">
      <a href="#top" className="brand" data-testid="brand-link"><img src={logo} alt="CleAir Humidity Solutions" /></a>
      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
        <a data-testid="nav-collection" href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
        <a data-testid="nav-industries" href="#industries" onClick={() => setMenuOpen(false)}>Industries</a>
        <a data-testid="nav-testimonials" href="#testimonials" onClick={() => setMenuOpen(false)}>Clients</a>
        <a data-testid="nav-why" href="#why" onClick={() => setMenuOpen(false)}>Why dehumidify</a>
        <a data-testid="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
      </div>
      <a data-testid="nav-call" href={phone} className="nav-contact"><Phone size={14} /> +91 93722 78876</a>
      <button data-testid="mobile-menu-button" className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
    </nav>
    <section className="hero" id="top" data-testid="hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Authorised Origin Dehumidifiers distributor</p>
        <h1><span>Perfecting</span><em>the balance of air.</em></h1>
        <p className="hero-intro">CleAir provides humidity control solutions for homes, industry and everything in between — from wardrobes to 40,000 cu.ft warehouses.</p>
        <div className="hero-actions">
          <a data-testid="hero-explore-button" href="#collection" className="circle-link">Explore collection <ArrowUpRight /></a>
          <a data-testid="hero-brochure-button" href={BROCHURE_URL} target="_blank" rel="noreferrer" className="brochure-link"><Download size={15} /> Brochure</a>
        </div>
      </div>
      <motion.div className="hero-image-wrap" style={{ y: imageY }}><img data-testid="hero-image" src="https://images.unsplash.com/photo-1682184805271-11671b7ecf4c?auto=format&fit=crop&w=1500&q=85" alt="Warm modern living space with controlled indoor climate" /></motion.div>
      <div className="hero-index">01 <span>/ 07</span></div>
    </section>

    <div className="marquee" data-testid="editorial-marquee"><div>CONTROLLED HUMIDITY. PROTECTED SPACES. <i>✳</i> CONTROLLED HUMIDITY. PROTECTED SPACES. <i>✳</i></div></div>

    <section className="intro section-pad" id="approach" data-testid="approach-section">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal} className="section-kicker">01 / The CleAir standard</motion.div>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal} className="intro-grid">
        <h2>Redefining the<br /><i>standards of humidity control.</i></h2>
        <div>
          <p className="large-copy">The best climate is the one you barely notice. We match homes, facilities and entire production floors with precisely sized dehumidification.</p>
          <p className="muted-copy">From a single wardrobe to a 40,000 cu.ft industrial floor, our specialists make choosing the right capacity refreshingly simple — and back it with pan-India service.</p>
          <div className="stat-row" data-testid="stats-row">{stats.map(([value, label]) => <div key={label} className="stat"><strong>{value}</strong><span>{label}</span></div>)}</div>
          <a data-testid="about-link" className="text-link" href="#contact">Talk to a specialist <ArrowUpRight size={16} /></a>
        </div>
      </motion.div>
    </section>

    <section className="collection section-pad" id="collection" data-testid="collection-section">
      <div className="collection-head">
        <div><p className="section-kicker">02 / The collection</p><h2>Find your <i>balance.</i></h2></div>
        <p className="collection-note">{products.length} Origin solutions<br />across five ranges</p>
      </div>
      <div className="category-tabs" data-testid="category-tabs">{categories.map((category) => <button key={category} type="button" data-testid={`category-${category.toLowerCase().replace(" ", "-")}`} className={activeCategory === category ? "active" : ""} onClick={() => selectCategory(category)}>{category}</button>)}</div>
      <div className="product-grid">
        {shown.map(([name, capacity, description, image, category, brochure], index) => (
          <motion.article key={`${category}-${name}`} initial="hidden" whileInView="show" viewport={{ once: true, amount: .12 }} variants={{ ...reveal, show: { ...reveal.show, transition: { ...reveal.show.transition, delay: (index % 3) * .07 } } }} className="product-card" data-testid={`product-card-${name.replaceAll(" ", "-").toLowerCase()}`}>
            <div className={`product-image mat-${category.toLowerCase().replace(" ", "-")}`}><span className="product-number">{String(index + 1).padStart(2, "0")}</span><img src={image} alt={`${name} dehumidifier`} loading="lazy" /><span className="capacity">{capacity}</span></div>
            <div className="product-meta"><div><p className={`product-type badge-${category.toLowerCase().replace(" ", "-")}`}>{category} range</p><h3>{name}</h3></div><ChevronDown size={18} /></div>
            <p className="product-description">{description}</p>
            <div className="product-actions">
              <ActionLinks product={name} brochureLink={brochure} />
            </div>
          </motion.article>
        ))}
      </div>
      {filtered.length > shown.length && <div className="load-more-wrap"><button data-testid="load-more-button" className="load-more" onClick={() => setVisibleCount(filtered.length)}>View all {filtered.length} models <ChevronDown size={15} /></button></div>}
    </section>

    <section className="industries section-pad" id="industries" data-testid="industries-section">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal}>
        <p className="section-kicker">03 / Industrial applications</p>
        <h2>Where humidity control<br /><i>matters the most.</i></h2>
        <p className="industries-lede"><Factory size={16} /> Humidity is a process variable, not a comfort detail. These industries rely on it every day.</p>
      </motion.div>
      <div className="industry-list">
        {industries.map(([name, copy, number], index) => (
          <motion.div key={name} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} variants={{ ...reveal, show: { ...reveal.show, transition: { ...reveal.show.transition, delay: index * .05 } } }} className="industry-row" data-testid={`industry-${name.toLowerCase().replaceAll(" ", "-").replaceAll("&", "and")}`}>
            <span className="industry-number">{number}</span>
            <h3>{name}</h3>
            <p>{copy}</p>
            <Building2 size={20} strokeWidth={1.2} className="industry-icon" />
          </motion.div>
        ))}
      </div>
    <div className="industries-cta"><p>Not sure which capacity your facility needs?</p><ActionLinks /></div>
    </section>

    <section className="why section-pad" id="why" data-testid="why-section">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal}>
        <p className="section-kicker">04 / Why dehumidify</p>
        <h2>Nine ways to a <i>drier, healthier</i> space.</h2>
      </motion.div>
      <div className="points-grid" data-testid="nine-points-grid">
        {ninePoints.map(([title, copy, icon], index) => (
          <motion.div key={title} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} variants={{ ...reveal, show: { ...reveal.show, transition: { ...reveal.show.transition, delay: (index % 3) * .07 } } }} className="point-card" data-testid={`point-${index + 1}`}>
            <div className="point-icon">{pointIcons[icon]}</div>
            <h4>{title}</h4>
            <p>{copy}</p>
          </motion.div>
        ))}
      </div>
      <div className="locations-strip" data-testid="locations-strip">
        <span className="locations-label"><MapPin size={15} /> Locations we serve</span>
        <div className="locations-list">{locations.map((loc) => <span key={loc} data-testid={`location-${loc.toLowerCase()}`}>{loc}</span>)}</div>
      </div>
    </section>

    <section className="testimonials section-pad" id="testimonials" data-testid="testimonials-section">
      <div className="testimonials-header">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: .3 }} variants={reveal}>
          <p className="section-kicker">05 / In their words</p>
          <h2 style={{ marginBottom: 0 }}>Trusted where <i>humidity</i> costs money.</h2>
        </motion.div>
      </div>
      <div className="testimonial-grid">
        {testimonials.map(([quote, person, org], index) => (
          <motion.figure key={person} initial="hidden" whileInView="show" viewport={{ once: true, amount: .25 }} variants={{ ...reveal, show: { ...reveal.show, transition: { ...reveal.show.transition, delay: index * .08 } } }} className="testimonial-card" data-testid={`testimonial-${index + 1}`}>
            <Quote size={20} strokeWidth={1.2} />
            <blockquote style={{ fontSize: '1.1rem', marginBottom: '20px' }}>{quote}</blockquote>
            <figcaption><strong>{person}</strong><span>{org}</span></figcaption>
          </motion.figure>
        ))}
      </div>
      
      {/* Integrated Live Review System */}
      <ReviewSection />
    </section>

    <section className="manifesto" data-testid="manifesto-section">
      <div className="manifesto-word">Breathe<br /><i>easier.</i></div>
      <div className="manifesto-detail"><Leaf size={26} strokeWidth={1} /><p>Thoughtful technology for the invisible details that shape how a space feels, works and lasts.</p><span>06 / CleAir philosophy</span></div>
    </section>

    <section className="contact section-pad" id="contact" data-testid="contact-section">
      <div className="contact-top"><p className="section-kicker">07 / Begin a conversation</p><h2>Let’s make<br /><i>your space better.</i></h2></div>
      <div className="contact-bottom">
        <div>
          <p className="contact-lede">Tell us what your space needs. We’ll size the right unit and call you back the same day.</p>
          <EnquiryForm />
          <a data-testid="download-brochure-button" href={BROCHURE_URL} target="_blank" rel="noreferrer" className="brochure-banner"><Download size={18} /><span><strong>Download the brochure</strong><em>Full home range, specs & sizing guide — PDF</em></span><ArrowUpRight size={16} /></a>
        </div>
        <div className="contact-actions">
          <a data-testid="contact-whatsapp" href={`${whatsapp}?text=${encodeURIComponent(WHATSAPP_GENERAL_MESSAGE)}`} target="_blank" rel="noreferrer"><span>WhatsApp us</span><ArrowUpRight /></a>
          <a data-testid="contact-phone" href={phone}><span>+91 93722 78876</span><Phone /></a>
          <a data-testid="contact-email" href={email}><span>Sales@cleair.co.in</span><Mail /></a>
        </div>
      </div>
    </section>

    <footer className="footer" data-testid="site-footer"><a href="#top" data-testid="footer-brand"><img src={logo} alt="CleAir" /></a><span>Authorised distributor — Origin Dehumidifiers.</span><span>© CleAir Humidity Solutions</span></footer>
  </main>;
}

export default App;``

