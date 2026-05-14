export default function CarbonEnergyAuditWebsite() {
  const services = [
    {
      title: 'Power Plant Audits',
      description:
        'Comprehensive thermal efficiency studies, emissions monitoring, auxiliary power optimization, and ESG reporting for coal, gas, hydro, and renewable power stations.',
    },
    {
      title: 'Building Energy Audits',
      description:
        'HVAC performance analysis, lighting optimization, energy benchmarking, green building compliance, and carbon footprint reduction strategies.',
    },
    {
      title: 'Mining & Industrial Audits',
      description:
        'Energy intensity assessment, process optimization, diesel consumption analysis, ventilation efficiency, and decarbonization planning for mining operations.',
    },
  ];

  const stats = [
    { value: '35%', label: 'Average Energy Savings Identified' },
    { value: '500+', label: 'Industrial Audits Completed' },
    { value: '120K+', label: 'Tons of CO₂ Reduced' },
    { value: '24/7', label: 'Technical Support & Monitoring' },
  ];

  const process = [
    'Site Inspection & Data Collection',
    'Energy Consumption Mapping',
    'Carbon Emission Assessment',
    'Performance Benchmarking',
    'Optimization Recommendations',
    'Implementation & Monitoring',
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-slate-950" />

        <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">Carbonedge Energy Solutions</h1>
            <p className="text-sm text-slate-300">Carbon & Energy Audit Specialists • Managing Director: Anchala Rana</p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm text-slate-200">
            <a href="#services" className="hover:text-emerald-400 transition">Services</a>
            <a href="#process" className="hover:text-emerald-400 transition">Process</a>
            <a href="#industries" className="hover:text-emerald-400 transition">Industries</a>
            <a href="#contact" className="hover:text-emerald-400 transition">Contact</a>
          </nav>
        </header>

        <div className="relative z-10 max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/20 rounded-full px-4 py-2 text-sm text-emerald-300 mb-6">
              Sustainable Energy Intelligence
            </div>

            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Carbon & Energy Audits for
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400"> Power Plants, Buildings & Mines</span>
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              We help industries reduce emissions, improve efficiency, optimize operational performance, and achieve sustainability targets through advanced energy and carbon auditing solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-emerald-500 hover:bg-emerald-400 transition px-6 py-3 rounded-2xl text-slate-950 font-semibold shadow-lg shadow-emerald-500/30">
                Request Audit
              </button>

              <button className="border border-white/20 hover:border-emerald-400 hover:text-emerald-300 transition px-6 py-3 rounded-2xl font-semibold">
                Download Brochure
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-emerald-500/20 rounded-full" />

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((item, index) => (
                  <div
                    key={index}
                    className="bg-slate-900/70 border border-white/5 rounded-2xl p-6"
                  >
                    <h3 className="text-3xl font-bold text-emerald-400 mb-2">
                      {item.value}
                    </h3>
                    <p className="text-sm text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-white/10 p-6">
                <p className="text-sm uppercase tracking-widest text-cyan-300 mb-2">
                  Live Monitoring
                </p>
                <h4 className="text-2xl font-bold mb-2">
                  Real-Time Energy Analytics
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Smart dashboards and AI-powered reporting for emissions, fuel consumption, and operational efficiency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-4">
            Our Expertise
          </p>
          <h3 className="text-4xl font-bold mb-6">
            Industry-Focused Audit Solutions
          </h3>
          <p className="text-slate-300 max-w-3xl mx-auto text-lg">
            Tailored energy and sustainability audits designed to improve performance, reduce operational costs, and support environmental compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-emerald-400/40 hover:-translate-y-2 transition duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 mb-6 flex items-center justify-center text-2xl font-bold text-slate-950">
                {index + 1}
              </div>

              <h4 className="text-2xl font-semibold mb-4 group-hover:text-emerald-300 transition">
                {service.title}
              </h4>

              <p className="text-slate-300 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section
        id="process"
        className="bg-gradient-to-b from-slate-900 to-slate-950 border-y border-white/10"
      >
        <div className="max-w-7xl mx-auto px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
                Audit Workflow
              </p>
              <h3 className="text-4xl font-bold mb-6">
                Structured Carbon & Energy Assessment Process
              </h3>
              <p className="text-slate-300 text-lg leading-relaxed mb-8">
                Our technical team combines field measurements, digital analytics, benchmarking, and sustainability frameworks to deliver actionable recommendations.
              </p>

              <div className="space-y-4">
                {process.map((step, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 bg-white/5 rounded-2xl p-4 border border-white/10"
                  >
                    <div className="w-10 h-10 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <p className="text-slate-200 font-medium">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <div className="space-y-6">
                <div>
                  <p className="text-sm uppercase tracking-widest text-emerald-300 mb-2">
                    Sustainability Targets
                  </p>
                  <div className="w-full bg-slate-800 rounded-full h-4 overflow-hidden">
                    <div className="h-full w-[82%] bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
                  </div>
                  <p className="text-right mt-2 text-sm text-slate-300">82% Progress</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-slate-900/60 rounded-2xl p-6 border border-white/5">
                    <h4 className="text-3xl font-bold text-cyan-400 mb-2">18%</h4>
                    <p className="text-sm text-slate-300">Fuel Cost Reduction</p>
                  </div>

                  <div className="bg-slate-900/60 rounded-2xl p-6 border border-white/5">
                    <h4 className="text-3xl font-bold text-emerald-400 mb-2">27%</h4>
                    <p className="text-sm text-slate-300">Emission Reduction</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 rounded-2xl p-6 border border-white/10">
                  <h4 className="text-xl font-semibold mb-3">Compliance & ESG Reporting</h4>
                  <p className="text-slate-300 leading-relaxed">
                    Support for ISO 50001, carbon disclosure frameworks, sustainability reporting, and regulatory energy compliance standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <p className="text-emerald-400 uppercase tracking-[0.3em] text-sm mb-4">
            Sectors We Serve
          </p>
          <h3 className="text-4xl font-bold mb-6">
            Trusted Across High-Energy Industries
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Thermal Power Plants', 'Commercial Buildings', 'Mining Operations', 'Manufacturing Units'].map(
            (industry, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center hover:border-cyan-400/40 hover:bg-white/10 transition"
              >
                <div className="text-5xl mb-4">
                  {['⚡', '🏢', '⛏️', '🏭'][index]}
                </div>
                <h4 className="text-xl font-semibold">{industry}</h4>
              </div>
            )
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-900 border-t border-white/10">
        <div className="max-w-5xl mx-auto px-8 py-24 text-center">
          <p className="text-cyan-400 uppercase tracking-[0.3em] text-sm mb-4">
            Get Started
          </p>

          <h3 className="text-5xl font-bold mb-6">
            Ready to Optimize Energy & Reduce Emissions?
          </h3>

          <p className="text-slate-300 text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
            Connect with our audit specialists to schedule a site assessment and receive customized sustainability recommendations.
          </p>

          <div className="mb-8 text-lg text-slate-200 font-medium">
            Contact: +91 8005697220
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 px-8 py-4 rounded-2xl font-bold shadow-xl">
              Schedule Consultation
            </button>

            <button className="border border-white/20 hover:border-emerald-400 hover:text-emerald-300 transition px-8 py-4 rounded-2xl font-semibold">
              Contact Our Team
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-8 text-center text-slate-400 text-sm">
        © 2026 Carbonedge Energy Solutions • Managing Director: Anchala Rana • Carbon & Energy Audit Solutions for Sustainable Industries
      </footer>
    </div>
  );
}
