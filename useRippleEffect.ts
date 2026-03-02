import React, { useEffect, useRef } from 'react';

const useRippleEffect = <T extends HTMLElement>(
  ref: React.RefObject<T>
) => {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseDown = (event: MouseEvent) => {
      const ripple = document.createElement('span');
      const diameter = Math.max(element.clientWidth, element.clientHeight);
      const radius = diameter / 2;

      ripple.style.width = ripple.style.height = `${diameter}px`;
      ripple.style.left = `${event.clientX - element.offsetLeft - radius}px`;
      ripple.style.top = `${event.clientY - element.offsetTop - radius}px`;
      ripple.classList.add('ripple');

      element.appendChild(ripple);

      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    };

    element.addEventListener('mousedown', handleMouseDown);

    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
    };
  }, [ref]);
};

export default useRippleEffect;