import React, { useEffect, useRef } from 'react';

export const PhysicsObject = ({ body, children }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const updatePosition = () => {
      if (elementRef.current && body) {
        const { x, y } = body.position;
        const angle = body.angle;
        const offsetX = x - elementRef.current.offsetWidth / 2;
        const offsetY = y - elementRef.current.offsetHeight / 2;
        elementRef.current.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${angle}rad)`;
      }
      requestAnimationFrame(updatePosition);
    };

    updatePosition();

    return () => {};
  }, [body]);

  return (
    <div ref={elementRef} style={{ position: 'absolute' }}>
      {children}
    </div>
  );
};