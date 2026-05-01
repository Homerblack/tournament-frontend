import { useEffect, useState } from "react";
import api from "../services/api";

export default function Standings() {

  const [table, setTable] = useState([]);

  const tournamentId = 1;

  useEffect(() => {
    api.get(`/tournaments/${tournamentId}/standings`)
      .then(res => setTable(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>

      <h2 style={{ marginBottom: "15px" }}>Standings</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          textAlign: "center"
        }}
      >

        <thead>
          <tr style={{ background: "#111", color: "white" }}>
            <th style={{ padding: "10px" }}>Team</th>
            <th>Played</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>Pts</th>
          </tr>
        </thead>

        <tbody>
          {table.map((team, index) => (
            <tr
              key={team.teamId}
              style={{
                background:
                  index === 0 ? "#d4edda" :
                  index === 1 ? "#fff3cd" :
                  index === 2 ? "#f8d7da" :
                  "white",
                borderBottom: "1px solid #eee"
              }}
            >
              <td style={{ padding: "10px", fontWeight: "bold" }}>
                {team.teamName}
              </td>
              <td>{team.played}</td>
              <td>{team.wins}</td>
              <td>{team.draws}</td>
              <td>{team.losses}</td>
              <td>{team.goalsFor}</td>
              <td>{team.goalsAgainst}</td>
              <td style={{ fontWeight: "bold" }}>
                {team.points}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}