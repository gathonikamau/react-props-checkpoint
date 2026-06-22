import "bootstrap/dist/css/bootstrap.min.css";

import PlayersList from "../components/playerList";

function App() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          marginTop: "30px",
        }}
      >
        Football Players Gallery 2026
      </h1>

      <PlayersList />
    </div>
  );
}

export default App;
