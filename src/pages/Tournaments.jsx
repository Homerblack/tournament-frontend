import { useEffect, useState } from "react";
import api from "../services/api";

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([]);

  const [name, setName] = useState("");
  const [season, setSeason] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // GET tournaments
  const fetchTournaments = () => {
    api.get("/tournaments")
      .then(res => setTournaments(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  // POST tournament
  const createTournament = (e) => {
    e.preventDefault();

    api.post("/tournaments", {
      name,
      season,
      startDate,
      endDate
    })
    .then(() => {
      setName("");
      setSeason("");
      setStartDate("");
      setEndDate("");
      fetchTournaments();
    })
    .catch(err => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Tournaments</h2>

      {/* FORM */}
      <form onSubmit={createTournament} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tournament Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Season"
          value={season}
          onChange={(e) => setSeason(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />

        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />

        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />

        <button type="submit" style={{ marginLeft: "10px" }}>
          Add Tournament
        </button>
      </form>

      {/* LIST */}
      {tournaments.map(t => (
        <div key={t.id} style={{ marginBottom: "10px" }}>
          <b>{t.name}</b> ({t.season})
        </div>
      ))}
    </div>
  );
}