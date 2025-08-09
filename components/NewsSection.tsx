
import React, { useState, useMemo } from 'react';
import { useNews } from '../hooks/useNews';
import NewsCard from './NewsCard';

const categories = ['Novelas', 'Filmes', 'Séries'];

const NewsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);
  const { newsItems } = useNews();

  const filteredNews = useMemo(() => {
    return newsItems.filter(item => item.category === activeTab);
  }, [newsItems, activeTab]);

  return (
    <div id="news" className="bg-brand-dark/50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-white mb-4">Confira nossas novidades</h2>
        <p className="text-center text-gray-400 mb-8">O que há de novo para você assistir.</p>
        
        <div className="flex justify-center border-b border-brand-purple/50 mb-8">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-4 py-3 font-medium text-sm sm:text-base transition-colors duration-200 focus:outline-none
                ${activeTab === category 
                  ? 'border-b-2 border-brand-accent text-brand-accent' 
                  : 'text-gray-400 hover:text-white'
                }`
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
            {filteredNews.length > 0 ? (
                filteredNews.map(item => (
                    <NewsCard key={item.id} imageUrl={item.imageUrl} />
                ))
            ) : (
                <div className="w-full text-center py-10">
                    <p className="text-gray-500">Nenhuma novidade nesta categoria por enquanto.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
