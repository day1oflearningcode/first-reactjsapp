import React from 'react';

export const ProductCard = ({ movie }) => {
  return (
    <div style={{ backgroundColor: '#222', borderRadius: '8px', padding: '16px', width: '200px', textAlign: 'center' }}>
      <img src={movie.image} alt={movie.title} style={{ width: '100%', borderRadius: '4px' }} />
      <h2 style={{ fontSize: '1.5rem', margin: '8px 0' }}>{movie.title}</h2>
      <p style={{ margin: '4px 0', color: '#ccc' }}>{movie.genre}</p>
      <p style={{ margin: '4px 0', fontWeight: 'bold' }}>Rating: {movie.rating}</p>
      <p style={{ margin: '4px 0', color: movie.watched ? 'green' : 'red' }}>
        {movie.watched ? 'Watched' : 'Not Watched'}
      </p>
    </div>
  );
};