import { useEffect, useState } from "react";
import api from "../services/api";

export default function Matches() {

  const [tournaments, setTournaments] = useState([]);
  const [teams, setTeams] = useState([]);

  const [tournamentId, setTournamentId] = useState("");
  const [homeTeamId, setHomeTeamId] = useState("");
  const [awayTeamId, setAwayTeamId] = useState("");
  const [homeScore, setHomeScore] = useState("");
  const [awayScore, setAwayScore] = useState("");

  useEffect(() => {
    api.get("/tournaments").then(res => setTournaments(res.data));
    api.get("/teams").then(res => setTeams(res.data));
  }, []);

  const createMatch = (e) => {
    e.preventDefault();

    api.post("/matches", {
      tournamentId,
      homeTeamId,
      awayTeamId,
      homeScore,
      awayScore,
      matchDate: new Date().toISOString().split("T")[0]
    })
    .then(res => {
      console.log("Match created:", res.data);
      alert("Match saved!");
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Create Match</h2>

      <form onSubmit={createMatch}>

        {/* Tournament */}
        <select onChange={(e) => setTournamentId(e.target.value)}>
          <option>Select Tournament</option>
          {tournaments.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>

        <br /><br />

        {/* Home Team */}
        <select onChange={(e) => setHomeTeamId(e.target.value)}>
          <option>Select Home Team</option>
          {teams.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>

        <br /><br />

        {/* Away Team */}
        <select onChange={(e) => setAwayTeamId(e.target.value)}>
          <option>Select Away Team</option>
          {teams.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>

        <br /><br />

        {/* Score */}
        <input
          type="number"
          placeholder="Home Score"
          onChange={(e) => setHomeScore(e.target.value)}
        />

        <input
          type="number"
          placeholder="Away Score"
          onChange={(e) => setAwayScore(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <br /><br />

        <button type="submit">Save Match</button>
      </form>
    </div>
  );
}