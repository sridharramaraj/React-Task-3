import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './BounceCards.css';

export default function BounceCards({ images = [] }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.card',
        { scale: 0 },
        {
          scale: 1,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.8)',
          delay: 0.3
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bounceCardsContainer" ref={containerRef}>
      {images.map((user, index) => (
        <div className="card" key={index}>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Age: {user.age}</p>
          <p>City: {user.city}</p>
          <p>Phone: {user.phnumber}</p>
        </div>
      ))}
    </div>
  );
}
