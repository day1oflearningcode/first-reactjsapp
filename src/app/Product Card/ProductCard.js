export function ProductCard({ movie }) {
  const ratingStars = Math.round(movie.rating);

  return (
    <div
      style={{
        width: "260px",
        backgroundColor: "#1f1f1f",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={movie.image}
        alt={movie.title}
        referrerPolicy="no-referrer"
        style={{ width: "100%", height: "340px", objectFit: "cover" }}
      />
      <div style={{ padding: "16px" }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", margin: "0 0 8px 0" }}>{movie.title}</h2>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
          <span style={{ fontSize: "0.9rem", color: "#aaa" }}>{movie.genre}</span>
          <span
            style={{
              padding: "2px 8px",
              borderRadius: "4px",
              fontSize: "0.75rem",
              fontWeight: "bold",
              backgroundColor: movie.watched ? "#2e7d32" : "#c62828",
              color: "#fff",
            }}
          >
            {movie.watched ? "Watched" : "Unwatched"}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "0.9rem", color: "#fbc02d" }}>
          {"★".repeat(ratingStars)}
          <span style={{ color: "#555" }}>{"★".repeat(5 - ratingStars)}</span>
        </p>
      </div>
    </div>
  );
}