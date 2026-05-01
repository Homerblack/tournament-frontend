import { Link } from "react-router-dom";

export default function Layout({ children }) {
  return (
    <div style={{ fontFamily: "Arial" }}>

      {/* NAVBAR */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 20px",
        background: "#111",
        color: "white"
      }}>

        <div style={{ fontWeight: "bold" }}>
          ⚽ Tournament Manager
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <Link style={linkStyle} to="/">Home</Link>
          <Link style={linkStyle} to="/teams">Teams</Link>
          <Link style={linkStyle} to="/matches/list">Matches</Link>
          <Link style={linkStyle} to="/standings">Standings</Link>
        </div>

      </div>

      {/* PAGE CONTENT */}
      <div style={{ padding: "20px" }}>
        {children}
      </div>

    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "14px"
};