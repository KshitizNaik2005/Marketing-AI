import { useContext } from "react";
import "../styles/Layout.css";
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
import { LoadingContext } from "../context/LoadingContext";

function MainLayout({ children }) {
  const { loading } = useContext(LoadingContext);

  return (
    <>
      {loading && <LoadingSpinner />}
      <div className="main-layout">

        <aside className="sidebar">
          <h2 className="sidebar-title text-gradient">MarketAI</h2>

          <nav className="sidebar-nav">
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/campaigns">Campaigns</Link>
            <Link to="/create-post">Create Post</Link>
            <Link to="/analytics">Analytics</Link>
            <Link to="/profile">Profile</Link>
          </nav>
        </aside>

        <main className="layout-content">
          {children}
        </main>

      </div>
    </>
  );
}

export default MainLayout;