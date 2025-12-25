import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const { token } = useAuth();
  const [inquiries, setInquiries] = useState([]);

  useEffect(() => {
    if (!token) return;

    axios
      .get(`${API_URL}/inquiries`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => setInquiries(res.data))
      .catch(() => setInquiries([]));
  }, [token]);

  return (
    <main className="page">
      <h1>Admin Dashboard</h1>
      <h2>Client Inquiries</h2>
      <ul>
        {inquiries.map((i) => (
          <li key={i._id}>
            <strong>{i.name}</strong> ({i.email}) – {i.subject}
          </li>
        ))}
      </ul>
    </main>
  );
};

export default AdminDashboard;
