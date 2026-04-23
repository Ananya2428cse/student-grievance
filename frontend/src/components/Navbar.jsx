import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <h3>Grievance System</h3>
      <button onClick={logout}>Logout</button>
    </div>
  );
}