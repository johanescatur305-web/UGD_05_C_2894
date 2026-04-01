import { useEffect, useState } from "react";
import { FaRedoAlt } from "react-icons/fa";

export default function Captcha({ setCaptchaValue }) {
  const [captcha, setCaptcha] = useState("");

  const generateCaptcha = () => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    const value = Array.from({ length: 5 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join("");

    setCaptcha(value);
    setCaptchaValue(value);
  };

  useEffect(() => {
    generateCaptcha();
  }, [setCaptchaValue]);

  return (
    <div className="captcha-row">
      <span className="captcha-label">Captcha:</span>
      <span className="captcha-value">{captcha || "-----"}</span>
      <button
        type="button"
        className="icon-button captcha-refresh"
        onClick={generateCaptcha}
        aria-label="Refresh captcha"
      >
        <FaRedoAlt />
      </button>
    </div>
  );
}
