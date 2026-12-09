import React, { useState, useEffect } from 'react';

export default function StudioSpotlight() {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [isPointerActive, setIsPointerActive] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
      setIsPointerActive(true);
    };

    const handleMouseLeave = () => {
      setIsPointerActive(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-700"
      style={{
        opacity: isPointerActive ? 0.35 : 0.15,
        background: `radial-gradient(600px circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(209, 10, 36, 0.14), rgba(255, 255, 255, 0.04) 40%, transparent 80%)`,
      }}
    />
  );
}
