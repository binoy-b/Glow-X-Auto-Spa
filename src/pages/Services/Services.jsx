import "./Services.css";

const services = [
  {
    name: "Express Wash",
    tag: "Quick & Clean",
    price: "₹299",
    duration: "30 min",
    desc: "Exterior rinse, foam wash, hand-dry, and tire dressing. Perfect for a quick refresh.",
    features: ["Exterior hand wash", "Foam pre-soak", "Wheel & tire clean", "Window wipe-down"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Normal Wash",
    tag: "Everyday Clean",
    price: "₹499",
    duration: "45 min",
    desc: "A thorough exterior wash with a light interior clean to keep your car fresh week to week.",
    features: ["Exterior hand wash", "Foam pre-soak", "Wheel & tire clean", "Interior vacuum", "Dashboard wipe", "Air freshener"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Full Wash",
    tag: "Most Popular",
    price: "₹599",
    duration: "1–1.5 hrs",
    desc: "Complete exterior and interior wash, leaving your car clean inside and out.",
    features: ["Normal Wash included", "Seat & mat cleaning", "Door panel wipe", "Glass clean", "Tyre dressing", "Final inspection"],
    accent: "var(--accent)",
    popular: true,
  },
  {
    name: "Ceramic Wash",
    tag: "Shine & Protection",
    price: "₹999",
    duration: "1.5–2 hrs",
    desc: "A premium wash finished with a ceramic-infused protective layer for deep gloss and water beading.",
    features: ["Full Wash included", "Ceramic-infused shampoo", "Hydrophobic finish", "UV protection", "Deep gloss shine"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Detail Wash",
    tag: "Showroom Finish",
    price: "₹1,499",
    duration: "3–4 hrs",
    desc: "Our most complete wash: full interior and exterior detailing for a showroom-ready car.",
    features: ["Ceramic Wash included", "Deep interior detail", "Seat shampoo", "Paint decontamination", "Engine bay clean", "Odor treatment", "Final inspection"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Underbody Coating",
    tag: "Rust & Noise Guard",
    price: "On Request",
    duration: "1-2 days",
    desc: "Protective underbody coating that shields your car from rust, moisture, and road debris while reducing road noise.",
    features: ["Underbody wash & degrease", "Rust protection", "Moisture barrier", "Stone chip guard", "Noise reduction"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Polish",
    tag: "Restore the Shine",
    price: "On Request",
    duration: "3–5 hrs",
    desc: "Machine polishing to remove swirls, light scratches, and oxidation, bringing back deep gloss to your paint.",
    features: ["Paint inspection", "Machine compound & polish", "Swirl removal", "Light scratch removal", "Gloss enhancement", "Wax finish"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Ceramic Coating",
    tag: "Long-Term Protection",
    price: "On Request",
    duration: "1–2 days",
    desc: "Professional nano-ceramic coating that protects paint from UV, scratches, and contaminants for years.",
    features: ["Surface decontamination", "Paint prep & polish", "Nano-ceramic application", "3–5 year protection", "Hydrophobic finish", "Warranty included"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "Graphene Coating",
    tag: "Next-Gen Protection",
    price: "On Request",
    duration: "1–2 days",
    desc: "Advanced graphene-based coating with high heat resistance and strong water repellency for a lasting, slick finish.",
    features: ["Paint decontamination", "Paint prep & polish", "Graphene application", "Heat resistance", "Water-spot resistance", "Warranty included"],
    accent: "var(--accent)",
    popular: false,
  },
  {
    name: "PPF",
    tag: "Paint Protection Film",
    price: "On Request",
    duration: "2–4 days",
    desc: "Self-healing transparent film applied over your paint to guard against stone chips, scratches, and stains.",
    features: ["Paint prep", "Precision-cut film", "Self-healing layer", "Stone chip protection", "Gloss or matte finish", "Warranty included"],
    accent: "var(--accent)",
    popular: false,
  },
];

export default function Services({ navigate }) {
  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container">
          <span className="label fade-up">What We Offer</span>
          <h1 className="section-title fade-up delay-1">OUR<br /><span style={{color: 'var(--accent)'}}>SERVICES</span></h1>
          <p className="section-sub fade-up delay-2">From a quick express wash to a full ceramic shield — we have a service for every need and every budget.</p>
        </div>
      </section>

      <section className="section services-list-section">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div className={`service-card card ${s.popular ? 'service-popular' : ''}`} key={i}
                   style={{'--svc-accent': s.accent}}>
                {s.popular && <div className="popular-badge">MOST POPULAR</div>}
                <div className="svc-header">
                  <div>
                    <span className="svc-tag">{s.tag}</span>
                    <h3 className="svc-name">{s.name}</h3>
                  </div>
                  <div className="svc-price-block">
                    <span className="svc-price">{s.price}</span>
                    <span className="svc-duration">{s.duration}</span>
                  </div>
                </div>
                <p className="svc-desc">{s.desc}</p>
                <ul className="svc-features">
                  {s.features.map((f, fi) => (
                    <li key={fi}><span className="check">✓</span> {f}</li>
                  ))}
                </ul>
                <button className="btn btn-primary svc-btn" onClick={() => navigate("booking")}>
                  Book This →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services-note">
        <div className="container" style={{textAlign: 'center'}}>
          <span className="label">Need Something Custom?</span>
          <h2 className="section-title">CAN'T FIND WHAT<br />YOU'RE LOOKING FOR?</h2>
          <p className="section-sub" style={{margin: '0 auto 32px', textAlign: 'center'}}>
            Contact us for custom packages tailored to your vehicle's specific needs.
          </p>
          <div style={{display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap'}}>
            <button className="btn btn-gold" onClick={() => navigate("contact")}>Get a Custom Quote</button>
            <button className="btn btn-outline" onClick={() => navigate("booking")}>Standard Booking</button>
          </div>
        </div>
      </section>
    </div>
  );
}
