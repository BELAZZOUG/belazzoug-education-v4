
const services = [
  {
    icon: "🌍",
    title: "Langues étrangères",
    description:
      "Français, anglais, allemand, russe et italien. Des cours adaptés à tous les niveaux.",
  },
  {
    icon: "🎓",
    title: "Préparation aux examens",
    description:
      "Préparation au TCF, TCF Canada, IELTS, Goethe et autres certifications internationales.",
  },
  {
    icon: "💻",
    title: "Formations professionnelles",
    description:
      "Informatique, programmation, AutoCAD, SolidWorks, MATLAB et nouvelles technologies.",
  },
  {
    icon: "📚",
    title: "Cours de soutien",
    description:
      "Accompagnement scolaire pour les élèves du primaire, du collège et du lycée.",
  },
  {
    icon: "✈️",
    title: "Études à l'étranger",
    description:
      "Orientation, dossiers universitaires et accompagnement dans les démarches internationales.",
  },
  {
    icon: "🤝",
    title: "Accompagnement personnalisé",
    description:
      "Conseils linguistiques, professionnels et académiques adaptés à votre projet.",
  },
];

export default function Home() {
  return (
    <main>
      <header>
        <div className="container nav">
          <a href="#" className="logo">
            ÉCOLE <span>BELAZZOUG</span>
          </a>

          <nav className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#apropos">À propos</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="accueil">
        <div className="container hero-content">
          <p>ÉDUCATION · LANGUES · FORMATION · INTERNATIONAL</p>

          <h1>
            Construisez votre avenir avec{" "}
            <span>École Belazzoug</span>
          </h1>

          <p>
            Développez vos compétences linguistiques et professionnelles.
            Préparez vos examens internationaux et réalisez vos projets
            académiques avec notre accompagnement.
          </p>

          <a className="btn" href="#services">
            Découvrir nos formations →
          </a>
        </div>
      </section>

      <section className="section" id="apropos">
        <div className="container section-title">
          <h2>Bienvenue à École Belazzoug</h2>
          <p>
            Un espace dédié à l'apprentissage des langues, au développement
            des compétences et à l'ouverture sur le monde.
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Nos services et formations</h2>
            <p>Des solutions pour apprendre, progresser et réussir.</p>
          </div>

          <div className="cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <div style={{ fontSize: "35px", marginBottom: "18px" }}>
                  {service.icon}
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <h2>Prêt à commencer votre parcours ?</h2>
          <p>
            Contactez notre équipe pour découvrir nos formations et choisir
            le programme qui vous correspond.
          </p>
          <a
            className="btn"
            href="https://wa.me/213553946442"
            target="_blank"
            rel="noreferrer"
          >
            Contactez-nous sur WhatsApp
          </a>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} École Belazzoug — Tous droits réservés.
        <p>Bordj Bou Arréridj, Algérie</p>
      </footer>
    </main>
  );
}
