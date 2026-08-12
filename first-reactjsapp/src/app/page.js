import { ProductCard } from "./Product Card/ProductCard";

export default function Home() {
  const movies = [
    {
      id: 1,
      title: "One Piece",
      genre: "Anime",
      rating: 1.5,
      watched: true,
      image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Inside Out 2",
      genre: "Movie",
      rating: 4.8,
      watched: false,
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Wednesday",
      genre: "Series",
      rating: 0.1,
      watched: true,
      image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Naruto",
      genre: "Anime",
      rating: 4.9,
      watched: false,
      image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Spider-Man",
      genre: "Movie",
      rating: 4.6,
      watched: false,
      image: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Stranger Things",
      genre: "Series",
      rating: 0,
      watched: true,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&auto=format&fit=crop",
    },
  ];

  return (
    <div style={{ padding: "32px", backgroundColor: "#141414", minHeight: "100vh", color: "#fff", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "32px" }}>Movies & Series</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "24px", justifyContent: "center" }}>
        {movies.map((movie) => (
          <ProductCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}