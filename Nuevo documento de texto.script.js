function Header() {
  return (
    <header>
      <div className="container" style={{display: "flex", justifyContent: "space-between", alignItems: "center", height: "80px"}}>
        <h1 style={{fontFamily: "'Playfair Display'", color: "#d6336c"}}>OnlyLace</h1>
        <nav>
          <a href="#services" style={{marginRight: "1rem"}}>Servicios</a>
          <a href="#contact-footer">Contacto</a>
        </nav>
        <button>Empezar Ahora</button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="hero" style={{textAlign: "center"}}>
      <div className="container">
        <h2 style={{fontSize: "2.5rem", fontWeight: "bold"}}>
          Estrategias de marketing para OnlyFans que multiplican tus ingresos
        </h2>
        <p style={{maxWidth: "700px", margin: "1rem auto", color: "#555"}}>
          Ofrecemos gestión profesional y asesoría personalizada para potenciar tu visibilidad, atraer más suscriptores internacionales y maximizar tus ganancias.
        </p>
        <div style={{marginTop: "1.5rem"}}>
          <button style={{marginRight: "1rem"}}>Contáctanos</button>
          <button style={{backgroundColor: "#fff", color: "#111", border: "1px solid #111"}}>Nuestros Servicios</button>
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Aumenta tu visibilidad", desc: "Llega a una audiencia más grande y relevante." },
    { title: "Creación de contenido", desc: "Producción de alta calidad para retener suscriptores." },
    { title: "Maximiza tus ganancias", desc: "Estrategias para optimizar tus ingresos." },
    { title: "Libertad para crear", desc: "Nos encargamos de la gestión por ti." },
    { title: "Crece en redes sociales", desc: "Ampliamos tu alcance y tráfico." },
    { title: "Resultados inmediatos", desc: "Impacto real desde el primer día." },
  ];

  return (
    <section id="services">
      <div className="container">
        <h2 style={{textAlign: "center", marginBottom: "2rem"}}>Gestión y promoción para impulsar tu crecimiento</h2>
        <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem"}}>
          {services.map((s, i) => (
            <div className="card" key={i}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact-footer">
      <div className="container">
        <h3>OnlyLace Maximizer</h3>
        <p>Deseo, estrategia y resultados.</p>
        <p>📧 onlylaceagency@gmail.com</p>
        <p>📞 +54 9 11 3560-2869</p>
        <p>📸 <a href="https://www.instagram.com/onlylaceagency" target="_blank">@onlylaceagency</a></p>
        <p>© {new Date().getFullYear()} OnlyLace Maximizer. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Footer />
    </>
  );
}

ReactDOM.render(<App />, document.getElementById("root"));
