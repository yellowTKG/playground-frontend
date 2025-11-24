// src/pages/Dashboard.tsx

import { Link } from "react-router-dom";
import { useAuth } from "../../auth/useAuth";


export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.username}!</h1>
      <Link to="/home">Home</Link>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
