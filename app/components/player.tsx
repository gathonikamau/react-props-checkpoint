import Card from "react-bootstrap/Card";

function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  return (
    <Card
      style={{
        width: "18rem",
        margin: "20px",
        borderRadius: "15px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        textAlign: "center",
      }}
    >
      <Card.Img
        variant="top"
        src={imageUrl}
        style={{
          height: "250px",
          objectFit: "cover",
          borderRadius: "15px 15px 0 0",
        }}
      />

      <Card.Body>
        <Card.Title>{name}</Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
          <br />
          <strong>Nationality:</strong> {nationality}
          <br />
          <strong>Jersey:</strong> #{jerseyNumber}
          <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

// Default props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300",
};

export default Player;
