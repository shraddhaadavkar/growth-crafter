import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const goHomeAndScroll = (id) => {
    if (location.pathname !== "/") {
      // Pehle home par jao
      navigate("/");
      // Thoda delay dekar scroll karo
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      // Already home par ho to direct scroll
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="navbar">
      <div className="logo" onClick={() => goHomeAndScroll("home")}>
       <img src="/icon.jpeg"  className="footer-logo" />
      </div>

      <nav>
        <button onClick={() => goHomeAndScroll("home")}>Home</button>
        <button onClick={() => goHomeAndScroll("about")}>About</button>
        <button onClick={() => goHomeAndScroll("services")}>Services</button>
        <button onClick={() => goHomeAndScroll("contact")}>Contact</button>

        {user?.role === "admin" && (
          <button onClick={() => navigate("/admin")}>Admin</button>
        )}
      </nav>

      <div className="auth">
        {user ? (
          <>
            {/* Chat link */}
            <Link to="/chat" className="chat-link">
              Chat
            </Link>

            <span>{user.name}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <button onClick={() => navigate("/login")}>Login</button>
            <button onClick={() => navigate("/register")}>Sign up</button>
          </>
        )}
      </div>

    </header>
  );
};

export default Navbar;
