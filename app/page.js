
const services = [
  {
    icon: "🌍",
    title: "Langues étrangères",
    intro: "Apprenez une nouvelle langue et développez votre communication.",
    programs: [
      "Français : A1, A2, B1, B2 et conversation.",
      "Anglais : General English, Grammar, Speaking et Writing.",
      "Allemand : niveaux A1, A2 et préparation Goethe.",
      "Russe : apprentissage général et conversation.",
      "Italien : initiation et communication.",
    ],
    audience: "Enfants, adolescents, étudiants et adultes.",
    method: "Cours en groupe ou individuels, en présentiel et en ligne.",
  },
  {
    icon: "🎓",
    title: "Préparation aux examens internationaux",
    intro: "Préparez vos certifications linguistiques avec un programme structuré.",
    programs: [
      "TCF Canada : compréhension orale, compréhension écrite, expression orale et écrite.",
      "TCF France et TCF DAP.",
      "IELTS Academic : Listening, Reading, Writing et Speaking.",
      "Goethe : préparation aux examens d'allemand.",
      "Tests blancs, corrections et stratégies d'examen.",
    ],
    audience: "Candidats aux études, à l'immigration et aux certifications.",
    method: "Cours intensifs, entraînements pratiques et suivi pédagogique.",
  },
  {
    icon: "💻",
    title: "Formations professionnelles",
    intro: "Développez des compétences techniques recherchées sur le marché du travail.",
    programs: [
      "AutoCAD : dessin technique et conception 2D/3D.",
      "SolidWorks : modélisation et conception mécanique.",
      "MATLAB / Simulink : calcul scientifique et simulation.",
      "Microsoft Word et Excel : bureautique professionnelle.",
      "Programmation : Python, C et C++.",
      "Robotique, intelligence artificielle et nouvelles technologies.",
    ],
    audience: "Étudiants, ingénieurs, techniciens et professionnels.",
    method: "Formation progressive avec exercices et applications pratiques.",
  },
  {
    icon: "📚",
    title: "Soutien scolaire",
    intro: "Un accompagnement pédagogique pour améliorer les résultats scolaires.",
    programs: [
      "Primaire : accompagnement et consolidation des acquis.",
      "CEM : mathématiques, langues et matières fondamentales.",
      "Lycée : préparation aux devoirs et examens.",
      "Révisions du BEM et du Baccalauréat.",
      "Exercices, méthodologie et suivi des progrès.",
    ],
    audience: "Élèves du primaire, du collège et du lycée.",
    method: "Groupes pédagogiques et séances de révision.",
  },
  {
    icon: "✈️",
    title: "Études à l'étranger",
    intro: "Un accompagnement dans la préparation de votre projet académique international.",
    programs: [
      "Campus France : préparation et organisation du dossier.",
      "Parcoursup : accompagnement dans les candidatures.",
      "Universités françaises et programmes internationaux.",
      "Recherche de formations et choix des établissements.",
      "Préparation du CV et de la lettre de motivation.",
    ],
    audience: "Lycéens, étudiants et candidats aux études supérieures.",
    method: "Orientation et accompagnement individuel selon le projet.",
  },
  {
    icon: "🤝",
    title: "Services administratifs et professionnels",
    intro: "Des services pour mieux préparer vos projets professionnels et internationaux.",
    programs: [
      "Rédaction et amélioration de CV internationaux.",
      "Lettres de motivation et correspondance professionnelle.",
      "Préparation de dossiers administratifs.",
      "Accompagnement pour les démarches d'apostille.",
      "Conseils et orientation pour les projets à l'étranger.",
    ],
    audience: "Étudiants, chercheurs d'emploi et professionnels.",
    method: "Accompagnement personnalisé selon les besoins.",
  },
];

export default function Home() {
  return (
    <main>
      <header>
        <div className="container nav">
          <a href="#accueil" className="logo">
            ÉCOLE <span>BELAZZOUG</span>
          </a>
          <nav className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#apropos">À propos</a>
            <a href="#services">Formations</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="accueil">
        <div className="container hero-content">
          <p>ÉDUCATION · LANGUES · FORMATION · INTERNATIONAL</p>
          <h1>
            Votre avenir commence avec{" "}
            <span>École Belazzoug</span>
          </h1>
          <p>
            Centre de langues et de formations professionnelles.
            Préparez vos examens internationaux, développez vos
            compétences et réalisez vos projets académiques.
          </p>
          <a className="btn" href="#services">
            Explorer nos formations →
          </a>
        </div>
      </section>

      <section className="section" id="apropos">
        <div className="container section-title">
          <h2>Qui sommes-nous ?</h2>
          <p>
            École Belazzoug est un centre dédié à l'enseignement des
            langues étrangères, à la formation professionnelle et à
            l'accompagnement académique. Notre objectif est de proposer
            un apprentissage structuré, pratique et adapté à chaque
            apprenant.
          </p>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Nos services et formations</h2>
            <p>
              Découvrez nos domaines de formation, nos programmes et
              les possibilités d'accompagnement.
            </p>
          </div>

          <div className="cards">
            {services.map((service, index) => (
              <article className="card" key={service.title}>
                <div style={{ fontSize: "38px", marginBottom: "16px" }}>
                  {service.icon}
                </div>
                <p style={{ color: "#b18b4d", fontWeight: "700" }}>
                  PROGRAMME 0{index + 1}
                </p>
                <h3>{service.title}</h3>
                <p>{service.intro}</p>

                <h4 style={{ marginTop: "22px", color: "#123d32" }}>
                  Nos programmes
                </h4>
                <ul style={{ paddingLeft: "20px", marginTop: "10px" }}>
                  {service.programs.map((program) => (
                    <li
                      key={program}
                      style={{
                        color: "#68716c",
                        lineHeight: "1.8",
                        marginBottom: "7px",
                      }}
                    >
                      {program}
                    </li>
                  ))}
                </ul>

                <h4 style={{ marginTop: "18px", color: "#123d32" }}>
                  Public concerné
                </h4>
                <p>{service.audience}</p>

                <h4 style={{ marginTop: "14px", color: "#123d32" }}>
                  Méthode d'apprentissage
                </h4>
                <p>{service.method}</p>

                <a
                  className="btn"
                  style={{
                    marginTop: "22px",
                    fontSize: "13px",
                    padding: "12px 18px",
                  }}
                  href={`https://wa.me/213553946442?text=${encodeURIComponent(
                    "Bonjour, je souhaite avoir plus d'informations sur : " +
                      service.title
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Demander des informations →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container section-title">
          <h2>Pourquoi choisir École Belazzoug ?</h2>
          <p>
            Des formations diversifiées, un accompagnement personnalisé
            et une approche orientée vers la progression et les objectifs
            de chaque apprenant.
          </p>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="container">
          <h2>Construisons votre projet ensemble</h2>
          <p>
            Contactez-nous pour connaître les prochaines sessions,
            les disponibilités et les modalités d'inscription.
          </p>
          <a
            className="btn"
            href="https://wa.me/213553946442"
            target="_blank"
            rel="noreferrer"
          >
            Contactez-nous sur WhatsApp
          </a>
          <p style={{ marginTop: "25px" }}>
            Bordj Bou Arréridj, Algérie
          </p>
        </div>
      </section>

      <footer>
        © {new Date().getFullYear()} École Belazzoug — Tous droits réservés.
      </footer>
    </main>
  );
}

