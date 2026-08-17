import { useNavigate, Link } from "react-router-dom";
import "../styles/Sliderpage.css";
import Slider from "./slider.jsx";

const SliderPage = () => {
  const navigate = useNavigate();

  const handleReturn = () => {
    navigate("/");
  };

  return (
    <div className="sliderpage-wrapper">
      {/* Header bar */}
      <header className="page-header">
        <div className="page-header-content">
          <button className="btn-back" onClick={handleReturn} aria-label="Retour à l'accueil">
            <span className="back-arrow">&larr;</span> Retour &agrave; l&apos;accueil
          </button>
          <div className="page-breadcrumbs">
            <Link to="/">DevLearn</Link> / <span>Quiz &amp; Slider</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="sliderpage-main">
        <div className="sliderpage-hero">
          <div className="slider-badge">Quiz Interactifs</div>
          <h1 className="sliderpage-title">Testez vos connaissances</h1>
          <p className="sliderpage-subtitle">
            Naviguez entre les onglets ci-dessous pour r&eacute;pondre aux questions sur HTML, CSS et JavaScript.
          </p>
        </div>

        {/* Dynamic Slider Component */}
        <Slider />
      </main>

      <footer className="page-footer">
        <p>&copy; {new Date().getFullYear()} DevLearn — Module Quiz &amp; Slider</p>
      </footer>
    </div>
  );
};

export default SliderPage;
