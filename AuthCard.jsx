export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="auth-card">
      <h1 className="auth-title">{title}</h1>
      {subtitle ? <p className="chance-label">{subtitle}</p> : null}
      {children}
    </div>
  );
}
