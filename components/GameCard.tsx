import React from 'react';

interface GameCardProps {
  title: string;
  imageUrl: string;
}

const GameCard: React.FC<GameCardProps> = ({ title, imageUrl }) => {
  return (
    <div className="relative group rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out">
      <img src={imageUrl} alt={title} className="w-full h-80 object-cover" />
      <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">{title}</h3>
        <button className="px-6 py-2 bg-brand-accent text-black font-bold rounded-full transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-brand-accent-hover">
          Jogar Agora
        </button>
      </div>
    </div>
  );
};

export default GameCard;
