import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import AuthCard from "./AuthCard";
import Captcha from "./Captcha";
import PasswordInput from "./PasswordInput";
import SocialLoginButtons from "./SocialLoginButtons";
import Toast from "./Toast";

const LOGIN_EMAIL = "2894@gmail.com";
const LOGIN_PASSWORD = "2894";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [captcha, setCaptcha] = useState("");
  const [inputCaptcha, setInputCaptcha] = useState("");
  const [chance, setChance] = useState(3);
  const [toast, setToast] = useState(null);
  const [error, setError] = useState({});

  useEffect(() => {
    if (!toast) return undefined;

    const timeoutId = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  const handleFieldChange = event => {
    const { name, type, checked, value } = event.target;

    setForm(current => ({
      ...current,
      [name]: type === "checkbox" ? checked : value
    }));

    setError(current => ({
      ...current,
      [name]: ""
    }));
  };

  const validate = () => {
    const nextError = {};
    let credentialMismatch = false;
    let hasBlockingValidation = false;

    if (!form.email.trim()) {
      nextError.email = "Email tidak boleh kosong";
      hasBlockingValidation = true;
    } else if (form.email.trim() !== LOGIN_EMAIL) {
      nextError.email = "Email harus sesuai dengan format npm kalian";
      credentialMismatch = true;
    }

    if (!form.password.trim()) {
      nextError.password = "Password tidak boleh kosong";
      hasBlockingValidation = true;
    } else if (form.password !== LOGIN_PASSWORD) {
      nextError.password = "Password harus sesuai dengan npm kalian";
      credentialMismatch = true;
    }

    if (!inputCaptcha.trim()) {
      nextError.captcha = "Captcha tidak boleh kosong";
      hasBlockingValidation = true;
    } else if (inputCaptcha.trim().toLowerCase() !== captcha.toLowerCase()) {
      nextError.captcha = "Captcha tidak sesuai";
      hasBlockingValidation = true;
    }

    setError(nextError);

    return {
      isValid: Object.keys(nextError).length === 0,
      consumeAttempt: credentialMismatch && !hasBlockingValidation
    };
  };

  const handleLogin = event => {
    event.preventDefault();
    if (chance === 0) return;

    const result = validate();
    if (!result.isValid) {
      if (!result.consumeAttempt) return;

      const nextChance = Math.max(chance - 1, 0);
      setChance(nextChance);
      setToast({
        variant: "error",
        message:
          nextChance === 0
            ? "Kesempatan login habis!"
            : `Login gagal! Sisa kesempatan: ${nextChance}`
      });
      return;
    }

    login();
    setToast({
      variant: "success",
      message: "Login berhasil! Mengarahkan ke halaman utama."
    });
    window.setTimeout(() => navigate("/home"), 700);
  };

  const resetChance = () => {
    setChance(3);
    setError({});
    setToast({
      variant: "success",
      message: "Kesempatan login berhasil direset!"
    });
  };

  const handleForgotPassword = () => {
    setToast({
      variant: "info",
      message: "Fitur forgot password belum tersedia."
    });
  };

  const handleSocialClick = provider => {
    setToast({
      variant: "info",
      message: `Login dengan ${provider} belum tersedia.`
    });
  };

  return (
    <main className="page-shell">
      <AuthCard title="Login" subtitle={`Sisa Kesempatan: ${chance}`}>
        <form className="auth-form" onSubmit={handleLogin}>
          <div className="field-group">
            <label className="field-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              className={`form-input ${error.email ? "input-error" : ""}`}
              value={form.email}
              onChange={handleFieldChange}
              placeholder="Masukan email"
              autoComplete="email"
            />
            <p className="field-error">{error.email || ""}</p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <PasswordInput
              id="password"
              name="password"
              value={form.password}
              onChange={handleFieldChange}
              placeholder="Masukan password"
              error={error.password}
            />

            <div className="auth-meta-row">
              <label className="remember-row">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleFieldChange}
                />
                Ingat saya
              </label>

              <button
                type="button"
                className="ghost-link"
                onClick={handleForgotPassword}
              >
                Forgot password?
              </button>
            </div>
          </div>

          <div className="field-group">
            <Captcha setCaptchaValue={setCaptcha} />
            <input
              name="captchaInput"
              className={`form-input ${error.captcha ? "input-error" : ""}`}
              value={inputCaptcha}
              onChange={event => {
                setInputCaptcha(event.target.value);
                setError(current => ({
                  ...current,
                  captcha: ""
                }));
              }}
              placeholder="Masukan captcha"
            />
            <p className="field-error">{error.captcha || ""}</p>
          </div>

          <button
            type="submit"
            className="auth-button auth-button-primary"
            disabled={chance === 0}
          >
            Sign In
          </button>

          <button
            type="button"
            className={`auth-button ${
              chance === 0
                ? "auth-button-reset-active"
                : "auth-button-secondary"
            }`}
            disabled={chance !== 0}
            onClick={resetChance}
          >
            Reset Kesempatan
          </button>

          <SocialLoginButtons onSelect={handleSocialClick} />

          <p className="auth-footer">
            Tidak punya akun?{" "}
            <Link className="auth-footer-link" to="/auth/register">
              Daftar
            </Link>
          </p>
        </form>
      </AuthCard>

      {toast ? <Toast message={toast.message} variant={toast.variant} /> : null}
    </main>
  );
}
