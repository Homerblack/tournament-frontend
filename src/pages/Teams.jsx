import { useEffect, useState } from "react";
import api from "../services/api";

export default function Teams() {
  const [teams, setTeams] = useState([]);

  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");

  // GET teams
  const fetchTeams = () => {
    api.get("/teams")
      .then(res => setTeams(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  // POST create team
  const createTeam = (e) => {
    e.preventDefault();

    api.post("/teams", {
      name,
      shortName
    })
    .then(() => {
      setName("");
      setShortName("");
      fetchTeams(); // refresh list
    })
    .catch(err => console.log(err));
  };

 return (
  <div>
    <h2>Teams</h2>

    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "15px"
    }}>
      {teams.map(team => (
        <div key={team.id} style={{
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
        }}>
          <h3>{team.name}</h3>
          <p>{team.shortName}</p>
        </div>
      ))}
    </div>
  </div>
);
}