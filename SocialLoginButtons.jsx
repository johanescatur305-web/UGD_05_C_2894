import { FaFacebookF, FaGithub, FaGoogle } from "react-icons/fa";

const providers = [
  {
    name: "Google",
    icon: <FaGoogle color="#dc2626" />
  },
  {
    name: "GitHub",
    icon: <FaGithub color="#111827" />
  },
  {
    name: "Facebook",
    icon: <FaFacebookF color="#2563eb" />
  }
];

export default function SocialLoginButtons({ onSelect }) {
  return (
    <div className="field-group">
      <div className="social-divider">
        <span>Atau masuk dengan</span>
      </div>

      <div className="social-row">
        {providers.map(provider => (
          <button
            key={provider.name}
            type="button"
            className="social-button"
            onClick={() => onSelect(provider.name)}
            aria-label={`Masuk dengan ${provider.name}`}
          >
            {provider.icon}
          </button>
        ))}
      </div>
    </div>
  );
}
