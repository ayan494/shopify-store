'use client';

export function WhySection() {
  const reasons = [
    {
      icon: 'i-truck',
      title: 'Concierge Delivery',
      desc: 'Premium shipments to your door within 48 hours, carefully tracked and presented.',
    },
    {
      icon: 'i-shield',
      title: 'Secured Transactions',
      desc: 'Bank-grade encryption protects every luxury purchase with military-standard security.',
    },
    {
      icon: 'i-return',
      title: 'Effortless Exchange',
      desc: '60 days to experience Orenza. Zero restocking fees, no questions asked.',
    },
    {
      icon: 'i-medal',
      title: 'Uncompromised Craftsmanship',
      desc: 'Every piece is hand-inspected by luxury specialists and stress-tested for perfection.',
    },
  ];

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section-head center reveal" style={{ marginLeft: 'auto', marginRight: 'auto' }}>
          <span className="eyebrow" style={{ justifyContent: 'center', width: '100%' }}>
            <span className="dot"></span> Why Orenza
          </span>
          <h2>Luxury redefined, excellence delivered</h2>
        </div>
        <div className="why-grid reveal-stagger">
          {reasons.map((reason, i) => (
            <div key={i} className="why-card glass">
              <div className="why-icon">
                <svg className="icon">
                  <use href={`#${reason.icon}`} />
                </svg>
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
