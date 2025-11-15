import { useState, useContext, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authServices";
import { authContext } from '../components/context/authContext.js';
import "../styles/auth.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [modalFading, setModalFading] = useState(false);
  const fadeTimerRef = useRef(null);
  const redirectTimerRef = useRef(null);
  const navigate = useNavigate();
  const { login } = useContext(authContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const data = await loginUser(username, password);

      // Update auth context with login data
      login(data.token, data.user);

      // Show success modal and schedule redirect
      setSuccessModalOpen(true);
      fadeTimerRef.current = setTimeout(() => setModalFading(true), 1500);
      redirectTimerRef.current = setTimeout(() => {
        setSuccessModalOpen(false);
        navigate("/home");
      }, 2000);
    } catch (error) {
      console.error("Login error:", error);
      setMessage(
        error.message || "Login failed. Please check your credentials."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h2>Admin Login</h2>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className={`auth-submit-btn ${isLoading ? "loading" : ""}`}
              disabled={isLoading}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {message && (
            <div
              className={`auth-message ${
                message.includes("✅") ? "success" : "error"
              }`}
            >
              {message}
            </div>
          )}

          {/* Success modal */}
          {successModalOpen && (
            <div className={`login-modal-overlay ${modalFading ? 'fade-out' : ''}`}>
              <div className={`login-modal ${modalFading ? 'fade-out' : ''}`}>
                <div className="login-modal-icon">✅</div>
                <h3>Login successful</h3>
                <p>You will be redirected to the Home page...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;