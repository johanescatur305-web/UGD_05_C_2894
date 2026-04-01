import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaBan, FaHome } from "react-icons/fa";

export default function NotAuthorized() {
  const navigate = useNavigate();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      navigate("/auth/login", { replace: true });
    }, 2200);

    return () => clearTimeout(timeoutId);
  }, [navigate]);

  return (
    <main className="page-shell">
      <section className="status-card">
        <div className="status-image" />
        <h2 className="status-title">
          <FaBan /> Anda belum login
        </h2>
        <p className="status-copy">
          Silakan login terlebih dahulu. Sistem akan mengarahkan kamu kembali ke
          halaman login.
        </p>
        <button
          type="button"
          className="status-button"
          onClick={() => navigate("/auth/login", { replace: true })}
        >
          <FaHome />
          Kembali
        </button>
      </section>
    </main>
  );
}
