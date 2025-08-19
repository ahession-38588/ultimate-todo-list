import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function SeasonSelector() {
  const { seasons, setSeasons } = useContext(AppContext);

  const handleChange = (season, startOrEnd, value) => {
    setSeasons({
      ...seasons,
      [season]: { ...seasons[season], [startOrEnd]: value },
    });
  };

  return (
    <div>
      <h1>Select Seasons</h1>
      {Object.keys(seasons).map((season) => (
        <div key={season}>
          <label>{season} Start:</label>
          <input
            type="date"
            value={seasons[season].start}
            onChange={(e) => handleChange(season, "start", e.target.value)}
          />
          <label>{season} End:</label>
          <input
            type="date"
            value={seasons[season].end}
            onChange={(e) => handleChange(season, "end", e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}

export default SeasonSelector;
