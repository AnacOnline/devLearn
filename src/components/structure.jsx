import { useState } from "react";
import { Link } from "react-router-dom";

const modulesData = [
  {
    id: "html",
    title: "HTML5",
    tag: "Structure",
    accent: "html",
    description: "Le langage fondamental pour structurer le contenu et l'arborescence de vos pages web.",
    topics: ["Balises sémantiques", "Formulaires accessibles", "Média & Canvas", "SEO & Open Graph"],
    codeSnippet: `<article class="card">
  <h2>Titre</h2>
  <p>Contenu accessible</p>
</article>`,
  },
  {
    id: "css",
    title: "CSS3",
    tag: "Style & Layout",
    accent: "css",
    description: "Le langage dédié à la mise en page, aux animations et au design adaptatif et responsive.",
    topics: ["Flexbox & CSS Grid", "Variables & Thèmes", "Animations & Keyframes", "Design Responsive"],
    codeSnippet: `.card {
  display: grid;
  gap: 1.5rem;
  transition: transform 0.3s;
}`,
  },
  {
    id: "js",
    title: "JavaScript",
    tag: "Interactivité",
    accent: "js",
    description: "Le langage de programmation moderne pour dynamiser l'interface et manipuler le DOM.",
    topics: ["ES6+ & Async/Await", "Gestion du DOM", "Fetch API & JSON", "Hooks & Composants"],
    codeSnippet: `const fetchData = async () => {
  const res = await fetch('/api');
  return res.json();
};`,
  },
];

const Structure = () => {
  const [selectedModule, setSelectedModule] = useState(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", password: "" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  // With HashRouter, using href="#id" would change the route and break navigation.
  // Scroll to the section manually instead and keep the hash route intact.
  const scrollToSection = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="landing-wrapper">
      {/* Header & Navigation */}
      <header className="header-nav">
        <div className="nav-container">
          <Link to="/" className="brand-logo">
            <span className="logo-icon">&lt;/&gt;</span>
            <span className="logo-text">DevLearn</span>
          </Link>

          <nav className="main-nav" aria-label="Navigation principale">
            <ul className="nav-links">
              <li>
                <a href="#modules" onClick={scrollToSection("modules")} className="nav-item">Modules</a>
              </li>
              <li>
                <Link to="/slider" className="nav-item">Quizz &amp; Tabs</Link>
              </li>
              <li>
                <Link to="/chrono" className="nav-item">Chronom&egrave;tre</Link>
              </li>
              <li>
                <a href="#auth" onClick={scrollToSection("auth")} className="nav-item btn-nav-cta">Connexion</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-badge">Apprentissage Web Moderne</div>
        <h1 className="hero-title">
          Ma&icirc;trisez le code avec simplicit&eacute; et pr&eacute;cision
        </h1>
        <p className="hero-subtitle">
          Explorez les modules essentiels du d&eacute;veloppement web moderne. Testez vos comp&eacute;tences avec nos quiz interactifs et am&eacute;liorez votre productivit&eacute;.
        </p>
        <div className="hero-actions">
          <a href="#modules" onClick={scrollToSection("modules")} className="btn btn-primary">Explorer les cours</a>
          <Link to="/slider" className="btn btn-secondary">D&eacute;couvrir les quiz</Link>
        </div>
      </section>

      {/* Main Modules Grid Section */}
      <section id="modules" className="modules-section">
        <div className="section-header">
          <h2 className="section-title">Parcours d&apos;apprentissage</h2>
          <p className="section-subtitle">Trois piliers fondamentaux pour concevoir des applications web performantes.</p>
        </div>

        <div className="modules-grid">
          {modulesData.map((module) => (
            <div key={module.id} className={`module-card module-${module.accent}`}>
              <div className="card-header">
                <span className={`tag-badge tag-${module.accent}`}>{module.tag}</span>
                <h3 className="card-title">{module.title}</h3>
              </div>
              <p className="card-desc">{module.description}</p>

              <div className="code-preview">
                <pre><code>{module.codeSnippet}</code></pre>
              </div>

              <div className="card-actions">
                <button
                  type="button"
                  className="card-btn"
                  onClick={() => setSelectedModule(module)}
                >
                  Tutoriels
                </button>
                <button
                  type="button"
                  className="card-btn"
                  onClick={() => setSelectedModule(module)}
                >
                  Exercices
                </button>
                <Link to="/slider" className="card-btn card-btn-accent">
                  Quizz
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Module Details Modal */}
      {selectedModule && (
        <div className="modal-overlay" onClick={() => setSelectedModule(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedModule.title} — Notions cl&eacute;s</h3>
              <button
                type="button"
                className="btn-close"
                onClick={() => setSelectedModule(null)}
                aria-label="Fermer la modal"
              >
                &times;
              </button>
            </div>
            <p className="modal-desc">{selectedModule.description}</p>
            <div className="topics-list">
              <h4>Au programme :</h4>
              <ul>
                {selectedModule.topics.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>
            </div>
            <div className="modal-footer">
              <Link to="/slider" className="btn btn-primary">Tester mes connaissances</Link>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSelectedModule(null)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Auth & Form Section */}
      <section id="auth" className="auth-section">
        <div className="auth-card">
          <div className="auth-header">
            <h3>Espace Membre</h3>
            <p>Connectez-vous pour sauvegarder votre progression</p>
          </div>

          {formSubmitted && (
            <div className="alert-success" role="alert">
              Connexion enregistr&eacute;e avec succ&egrave;s ! Bienvenue, {formData.name || "Apprenant"}.
            </div>
          )}

          <form
            name="contact"
            method="POST"
            data-netlify="true"
            onSubmit={handleFormSubmit}
            className="auth-form"
          >
            <input type="hidden" name="form-name" value="contact" />
            <div className="form-group">
              <label htmlFor="name" className="form-label">
                Nom d&apos;utilisateur
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-control"
                placeholder="Ex: alex_dev"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">
                Mot de passe
              </label>
              <input
                type="password"
                name="password"
                id="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-control"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                required
              />
            </div>

            <button className="btn btn-submit" type="submit">
              Se connecter
            </button>

            <div className="auth-links">
              <a
                href="#help"
                className="auth-link"
                onClick={(e) => e.preventDefault()}
              >
                Besoin d&apos;aide pour cr&eacute;er un compte ?
              </a>
              <a
                href="#reset"
                className="auth-link"
                onClick={(e) => e.preventDefault()}
              >
                Mot de passe oubli&eacute; ?
              </a>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <p>&copy; {new Date().getFullYear()} DevLearn. Tous droits r&eacute;serv&eacute;s.</p>
          <div className="footer-links">
            <Link to="/">Accueil</Link>
            <Link to="/slider">Quiz</Link>
            <Link to="/chrono">Chronom&egrave;tre</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Structure;
