import React from 'react';
import ParticleSphere from './ParticleSphere';

interface ThreeHeroCoreProps {
  className?: string;
  particlesCount?: number;
  sphereColor?: string;
}

const ThreeHeroCore: React.FC<ThreeHeroCoreProps> = ({
  className = '',
  particlesCount = 6000,
  sphereColor = '#ece8e1',
}) => {
  return (
    <div
      className={`relative w-full aspect-square max-w-[360px] sm:max-w-[460px] lg:max-w-[540px] mx-auto select-none touch-none ${className}`}
    >
      {/* Esfera 3D de Partículas Livre (Sem blocos ou textos ao redor, idêntica ao Drael.sh) */}
      <div className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing">
        <ParticleSphere
          particlesCount={particlesCount}
          particleScale={3}
          speed={9}
          smoothing={7}
          scale={10}
          rotationDirection="clockwise"
          drag={true}
          dragSpeed={5}
          stopOnHover={false}
          still={false}
          cursorOn={true}
          cursorRadiusUI={70}
          cursorStrengthUI={9}
          clickForce={5}
          sphereColor={sphereColor}
          className="w-full h-full"
        />
      </div>

      {/* Brilho e Aura 3D Sutil de Profundidade no Void */}
      <div
        className="absolute inset-0 pointer-events-none rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.06) 0%, rgba(112, 72, 232, 0.08) 35%, rgba(0, 245, 160, 0.04) 60%, transparent 75%)',
          filter: 'blur(50px)',
          zIndex: 1,
        }}
      />
    </div>
  );
};

export default ThreeHeroCore;
