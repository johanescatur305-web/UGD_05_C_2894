import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import Toast from "./Toast";
import { FaGamepad, FaPowerOff, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const timeoutId = setTimeout(() => setReady(true), 550);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;

    const timeoutId = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  const handleLogout = () => {
    logout();
    navigate("/auth/login");
  };

  const handleGameSelect = title => {
    setToast({
      variant: "info",
      message: `${title} belum tersedia. Ini baru menu utama sesuai acuan.`
    });
  };

  if (!ready) {
    return (
      <div className="loading-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <main className="home-shell">
      <h1 className="home-title">Selamat Datang!</h1>

      <button
        type="button"
        className="logout-button"
        title="Logout"
        onClick={handleLogout}
      >
        <FaPowerOff />
      </button>

      <section className="home-panel">
        <h2 className="home-panel-title">Choose Your Game</h2>

        <div className="game-grid">
          <button
            type="button"
            className="game-card game-card-amber"
            onClick={() => handleGameSelect("Game EEK")}
          >
            <span className="game-icon">
              <FaGamepad />
            </span>
            <span className="game-name">Game EEK</span>
            <span className="game-copy">
              Arcade chaos dengan vibe cepat dan playful.
            </span>
          </button>

          <button
            type="button"
            className="game-card game-card-green"
            onClick={() => handleGameSelect("Poop Survivors")}
          >
            <span className="game-icon">
              <FaShieldAlt />
            </span>
            <span className="game-name">Poop Survivors</span>
            <span className="game-copy">
              Survival mode dengan tampilan bold seperti referensi.
            </span>
          </button>
        </div>

        <p className="home-subcopy">
          Pick one to start playing and reduce lag!
        </p>
      </section>

      {toast ? <Toast message={toast.message} variant={toast.variant} /> : null}
    </main>
  );
}
