import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "./AuthCard";
import PasswordInput from "./PasswordInput";
import Captcha from "./Captcha";
import SocialLoginButtons from "./SocialLoginButtons";
import Toast from "./Toast";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [captcha, setCaptcha] = useState("");
  const [inputCaptcha, setInputCaptcha] = useState("");
  const [error, setError] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;

    const timeoutId = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  const updateField = event => {
    const { name, value } = event.target;
    setForm(current => ({
      ...current,
      [name]: value
    }));
    setError(current => ({
      ...current,
      [name]: ""
    }));
  };

  const validate = () => {
    const err = {};

    if (!form.username.trim()) err.username = "Username tidak boleh kosong";
    else if (form.username.length < 3 || form.username.length > 8)
      err.username = "Username harus 3-8 karakter";

    if (!form.email.trim()) err.email = "Email tidak boleh kosong";
    else if (!/^[^\s@]+@[^\s@]+\.(com|net|co)$/i.test(form.email.trim()))
      err.email = "Email harus memiliki pola email yang valid";

    if (!form.phone.trim()) err.phone = "Nomor telepon tidak boleh kosong";
    else if (!/^[0-9]+$/.test(form.phone) || form.phone.length < 10)
      err.phone = "Nomor telepon minimal 10 digit dan angka saja";

    if (!form.password) err.password = "Password tidak boleh kosong";
    else if (form.password.length < 8)
      err.password = "Password minimal 8 karakter";

    if (!form.confirmPassword)
      err.confirmPassword = "Konfirmasi password tidak boleh kosong";
    else if (form.password !== form.confirmPassword)
      err.confirmPassword = "Konfirmasi password harus sama dengan password";

    if (!inputCaptcha.trim()) err.captcha = "Captcha tidak boleh kosong";
    else if (inputCaptcha.trim().toLowerCase() !== captcha.toLowerCase())
      err.captcha = "Captcha tidak sesuai";

    setError(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = event => {
    event.preventDefault();
    if (!validate()) return;
    setToast({
      variant: "success",
      message: "Register berhasil! Mengarahkan ke login."
    });
    setTimeout(() => navigate("/auth/login"), 1200);
  };

  const handleSocialClick = provider => {
    setToast({
      variant: "info",
      message: `Register dengan ${provider} belum tersedia.`
    });
  };

  return (
    <main className="page-shell">
      <AuthCard title="Register">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label className="field-label" htmlFor="username">
              Username <span className="field-note">(max 8 karakter)</span>
            </label>
            <input
              id="username"
              name="username"
              className={`form-input ${error.username ? "input-error" : ""}`}
              value={form.username}
              onChange={updateField}
              placeholder="Masukkan username"
            />
            <p className="field-error">{error.username || ""}</p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="register-email">
              Email
            </label>
            <input
              id="register-email"
              name="email"
              type="email"
              className={`form-input ${error.email ? "input-error" : ""}`}
              value={form.email}
              onChange={updateField}
              placeholder="Masukkan email"
              autoComplete="email"
            />
            <p className="field-error">{error.email || ""}</p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="phone">
              Nomor Telepon
            </label>
            <input
              id="phone"
              name="phone"
              className={`form-input ${error.phone ? "input-error" : ""}`}
              value={form.phone}
              onChange={updateField}
              placeholder="Masukkan nomor telepon"
              inputMode="numeric"
            />
            <p className="field-error">{error.phone || ""}</p>
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="register-password">
              Password
            </label>
            <PasswordInput
              id="register-password"
              name="password"
              value={form.password}
              onChange={updateField}
              placeholder="Masukkan password"
              error={error.password}
              showStrength
              autoComplete="new-password"
            />
          </div>

          <div className="field-group">
            <label className="field-label" htmlFor="confirm-password">
              Konfirmasi Password
            </label>
            <PasswordInput
              id="confirm-password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={updateField}
              placeholder="Masukkan konfirmasi password"
              error={error.confirmPassword}
              autoComplete="new-password"
            />
          </div>

          <div className="field-group">
            <Captcha setCaptchaValue={setCaptcha} />
            <input
              name="captcha"
              className={`form-input ${error.captcha ? "input-error" : ""}`}
              value={inputCaptcha}
              onChange={event => {
                setInputCaptcha(event.target.value);
                setError(current => ({
                  ...current,
                  captcha: ""
                }));
              }}
              placeholder="Masukkan captcha"
            />
            <p className="field-error">{error.captcha || ""}</p>
          </div>

          <button type="submit" className="auth-button auth-button-primary">
            Register
          </button>

          <SocialLoginButtons onSelect={handleSocialClick} />

          <p className="auth-footer">
            Sudah punya akun?{" "}
            <Link className="auth-footer-link" to="/auth/login">
              Login
            </Link>
          </p>
        </form>
      </AuthCard>

      {toast ? <Toast message={toast.message} variant={toast.variant} /> : null}
    </main>
  );
}
