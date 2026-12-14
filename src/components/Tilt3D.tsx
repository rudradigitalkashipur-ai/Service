import { ReactNode, useState } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3D({ children, className = '', maxTilt = 5 }: Tilt3DProps) {
  const restingTransform = 'perspective(1100px) rotateX(1.2deg) rotateY(0deg) translateZ(0px)';
  const [transform, setTransform] = useState(restingTransform);
  const [isPressed, setIsPressed] = useState(false);

  function computeTilt(clientX: number, clientY: number, el: HTMLDivElement, boost = 1) {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const rotateY = (x - 0.5) * (maxTilt * 2.2 * boost);
    const rotateX = (0.5 - y) * (maxTilt * 2.2 * boost);
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) translateZ(${boost > 1 ? 10 : 6}px)`
    );
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch') {
      setIsPressed(true);
      computeTilt(e.clientX, e.clientY, e.currentTarget, 1.35);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'touch' && !isPressed) return;
    computeTilt(e.clientX, e.clientY, e.currentTarget, e.pointerType === 'touch' ? 1.35 : 1);
  }

  function resetTilt() {
    setIsPressed(false);
    setTransform(restingTransform);
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={resetTilt}
      onPointerCancel={resetTilt}
      onPointerLeave={resetTilt}
      style={{ transform, transformStyle: 'preserve-3d', transformOrigin: 'center center' }}
      className={`transition-transform duration-200 ease-out will-change-transform [&>*]:surface-3d ${className}`}
    >
      {children}
    </div>
  );
}
