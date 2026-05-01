import { Routes, Route, Link } from "react-router-dom";
import Teams from "./pages/Teams";
import Tournaments from "./pages/Tournaments";
import Matches from "./pages/Matches";
import MatchList from "./pages/MatchList";
import Standings from "./pages/Standings";
import Layout from "./components/Layout";

export default function App() {
  return (
    <div>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ marginRight: "10px" }}>Home</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/tournaments">Tournaments</Link>
        <Link to="/matches">Matches</Link>
        <Link to="/matches/list">Match List</Link>
        <Link to="/standings">Standings</Link>
      </nav>
      <Layout>
      <Routes>
        <Route path="/" element={<h1>Dashboard</h1>} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/matches/list" element={<MatchList />} />
        <Route path="/standings" element={<Standings />} />
      </Routes>
      </Layout>
    </div>
  );
}