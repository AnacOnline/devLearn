import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/chrono.css";

const ChronoComponent = () => {
  const navigate = useNavigate();

  // Real-time clock state
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Stopwatch timer state (in milliseconds)
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timestamps, setTimestamps] = useState([]);
  const timerRef = useRef(null);

  // Update current live time every second
  useEffect(() => {
    const clockInterval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    // Load saved timestamps from localStorage on mount
    try {
      const saved = JSON.parse(localStorage.getItem("devlearn-timestamps")) || [];
      setTimestamps(saved);
    } catch {
      setTimestamps([]);
    }

    return () => clearInterval(clockInterval);
  }, []);

  // Stopwatch interval management
  useEffect(() => {
    if (isRunning) {
      const startTime = Date.now() - elapsedTime;
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTime);
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, elapsedTime]);

  // Format milliseconds into MM:SS.cc
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);

    const pad = (n) => String(n).padStart(2, "0");
    return `${pad(minutes)}:${pad(seconds)}.${pad(centiseconds)}`;
  };

  // Toggle start / pause
  const handleToggleStart = () => {
    setIsRunning((prev) => !prev);
  };

  // Record a lap / timestamp
  const handleRecordLap = () => {
    const newEntry = {
      id: Date.now(),
      dateString: new Date().toLocaleTimeString("fr-FR"),
      elapsed: formatTime(elapsedTime),
    };
    const updated = [newEntry, ...timestamps];
    setTimestamps(updated);
    localStorage.setItem("devlearn-timestamps", JSON.stringify(updated));
  };

  // Reset stopwatch
  const handleResetStopwatch = () => {
    setIsRunning(false);
    setElapsedTime(0);
  };

  // Delete specific timestamp
  const handleDelete = (id) => {
    const updated = timestamps.filter((item) => item.id !== id);
    setTimestamps(updated);
    localStorage.setItem("devlearn-timestamps", JSON.stringify(updated));
  };

  // Clear all saved history
  const handleClearHistory = () => {
    setTimestamps([]);
    localStorage.removeItem("devlearn-timestamps");
  };

  const formattedDate = currentDateTime.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const formattedClock = currentDateTime.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  return (
    <div className="chrono-page-wrapper">
      {/* Header bar */}
      <header className="page-header">
        <div className="page-header-content">
          <button
            className="btn-back"
            onClick={() => navigate("/")}
            aria-label="Retour à l'accueil"
          >
            <span className="back-arrow">&larr;</span> Retour &agrave; l&apos;accueil
          </button>
          <div className="page-breadcrumbs">
            <Link to="/">DevLearn</Link> / <span>Chronom&egrave;tre &amp; Horloge</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="chrono-main">
        <div className="chrono-hero">
          <div className="chrono-badge">Outil de Productivit&eacute;</div>
          <h1 className="chrono-title">Chronom&egrave;tre &amp; Horloge</h1>
          <p className="chrono-subtitle">
            Mesurez vos sessions d&apos;apprentissage, enregistrez vos temps et suivez votre rythme de travail.
          </p>
        </div>

        <div className="chrono-grid">
          {/* Real-time Clock Card */}
          <div className="clock-card">
            <span className="card-label">Horloge en direct</span>
            <div className="live-time">{formattedClock}</div>
            <div className="live-date">{formattedDate}</div>
          </div>

          {/* Stopwatch Card */}
          <div className="stopwatch-card">
            <span className="card-label">Chronom&egrave;tre de session</span>
            <div className="stopwatch-display">{formatTime(elapsedTime)}</div>

            {/* Action Buttons */}
            <div className="stopwatch-actions">
              <button
                type="button"
                className={`btn btn-timer ${isRunning ? "btn-pause" : "btn-start"}`}
                onClick={handleToggleStart}
              >
                {isRunning ? "Pause" : elapsedTime > 0 ? "Reprendre" : "D\u00e9marrer"}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleRecordLap}
                disabled={elapsedTime === 0}
              >
                Enregistrer le tour
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleResetStopwatch}
                disabled={elapsedTime === 0 && !isRunning}
              >
                R&eacute;initialiser
              </button>
            </div>
          </div>
        </div>

        {/* Saved Timestamps History */}
        <section className="history-section">
          <div className="history-header">
            <h3>Historique des sessions ({timestamps.length})</h3>
            {timestamps.length > 0 && (
              <button
                type="button"
                className="btn-clear-history"
                onClick={handleClearHistory}
              >
                Tout effacer
              </button>
            )}
          </div>

          {timestamps.length === 0 ? (
            <div className="empty-history">
              <p>Aucun tour enregistr&eacute; pour le moment.</p>
              <span>Lancez le chronom&egrave;tre et cliquez sur &quot;Enregistrer le tour&quot; pour sauvegarder une session.</span>
            </div>
          ) : (
            <div className="timestamps-list">
              {timestamps.map((item, index) => (
                <div key={item.id} className="timestamp-item">
                  <div className="timestamp-info">
                    <span className="lap-number">Tour #{timestamps.length - index}</span>
                    <span className="lap-time">{item.elapsed}</span>
                    <span className="lap-date">&agrave; {item.dateString}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Supprimer le tour ${timestamps.length - index}`}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="page-footer">
        <p>&copy; {new Date().getFullYear()} DevLearn — Module Chronom&egrave;tre</p>
      </footer>
    </div>
  );
};

export default ChronoComponent;
