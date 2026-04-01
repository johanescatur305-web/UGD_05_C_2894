import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import PasswordStrength from "./PasswordStrength";

export default function PasswordInput({
  id,
  name,
  value,
  onChange,
  placeholder,
  error,
  showStrength = false,
  autoComplete = "current-password"
}) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div className="password-shell">
        <input
          id={id}
          name={name}
          className={`password-input ${error ? "input-error" : ""}`}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="icon-button password-toggle"
          onClick={() => setShow(current => !current)}
          aria-label={show ? "Sembunyikan password" : "Tampilkan password"}
        >
          {show ? <FaEye /> : <FaEyeSlash />}
        </button>
      </div>

      <p className="field-error">{error || ""}</p>
      {showStrength ? <PasswordStrength password={value} /> : null}
    </div>
  );
}
