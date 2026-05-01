import { useEffect, useState } from "react";
import api from "../services/api";

export default function MatchList() {

  const [matches, setMatches] = useState([]);

  useEffect(() => {
    // NOTE: we will improve this API later
    api.get("/matches/all")
      .then(res => setMatches(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
<div>
  <h2>Matches</h2>

  {matches.map(match => (
    <div key={match.id} style={{
      marginBottom: "10px",
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "8px",
      display: "flex",
      justifyContent: "space-between"
    }}>

      <span>{match.homeTeam}</span>

      <b>
        {match.homeScore} - {match.awayScore}
      </b>

      <span>{match.awayTeam}</span>

    </div>
  ))}
</div>
  );
}