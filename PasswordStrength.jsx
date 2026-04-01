const getStrengthColor = strength => {
  if (strength >= 100) return "#10b981";
  if (strength >= 75) return "#3b82f6";
  if (strength >= 50) return "#eab308";
  if (strength >= 25) return "#f97316";
  return "#d1d5db";
};

export default function PasswordStrength({ password }) {
  const strength = Math.min(
    (password.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password) ? 25 : 0) +
      (/[0-9]/.test(password) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password) ? 25 : 0),
    100
  );

  return (
    <div className="strength-block">
      <div className="strength-track">
        <div
          className="strength-fill"
          style={{
            width: `${strength}%`,
            background: getStrengthColor(strength)
          }}
        />
      </div>
      <p className="strength-text">Strength: {strength}%</p>
    </div>
  );
}
