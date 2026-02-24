import { useState, useCallback } from 'react';
import '../styles/StarAnimation.css';

export default function StarAnimation() {
  const [stars, setStars] = useState([]);

  const createStar = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const id = Date.now() + Math.random();
    const newStar = {
      id,
      x,
      y,
      size: Math.random() * 20 + 10,
      duration: Math.random() * 600 + 400
    };

    setStars(prev => [...prev, newStar]);

    setTimeout(() => {
      setStars(prev => prev.filter(star => star.id !== id));
    }, newStar.duration);
  }, []);

  return {
    stars,
    createStar,
    StarDisplay: () => (
      <div className="stars-container">
        {stars.map(star => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.x}px`,
              top: `${star.y}px`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              '--duration': `${star.duration}ms`
            }}
          >
            ⭐
          </div>
        ))}
      </div>
    )
  };
}
