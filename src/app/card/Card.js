export function Card({ student }) {
  return (
    <div style={{ padding: "36px", backgroundColor: "coral", margin: "10px" }}>
      <h2 style={{ fontWeight: 700 }}>{student.name}</h2>
      <p>{student.score}</p>
    </div>
  );
}