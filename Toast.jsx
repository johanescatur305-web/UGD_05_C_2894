import { FaCheckCircle, FaExclamationCircle, FaInfoCircle } from "react-icons/fa";

const icons = {
  success: <FaCheckCircle className="toast-icon" />,
  error: <FaExclamationCircle className="toast-icon" />,
  info: <FaInfoCircle className="toast-icon" />
};

export default function Toast({ message, variant = "info" }) {
  return (
    <div className={`toast toast-${variant}`}>
      {icons[variant] || icons.info}
      <p className="toast-message">{message}</p>
    </div>
  );
}
