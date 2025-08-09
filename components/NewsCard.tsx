
import React from 'react';

interface NewsCardProps {
  imageUrl: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ imageUrl }) => {
  return (
    <div className="relative flex-shrink-0 w-48 h-72 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300 ease-in-out snap-start group">
      <img src={imageUrl} alt="News item" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
    </div>
  );
};

export default NewsCard;
