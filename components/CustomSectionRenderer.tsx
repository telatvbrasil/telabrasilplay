
import React from 'react';
import { useCustomSection } from '../hooks/useCustomSection';
import type { ContentBlock } from '../context/CustomSectionContext';
import VideoPlayer from './VideoPlayer';

const textAlignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
};

const marginAlignClasses = {
    left: 'mr-auto',
    center: 'mx-auto',
    right: 'ml-auto'
};

const renderBlock = (block: ContentBlock) => {
    const alignClass = block.align ? textAlignClasses[block.align] : 'text-center';
    const marginClass = block.align ? marginAlignClasses[block.align] : 'mx-auto';

    switch (block.type) {
        case 'heading':
            return <h2 className={`text-4xl font-bold text-white mb-4 ${alignClass}`}>{block.content}</h2>;
        case 'text':
            return <p className={`text-lg text-gray-300 leading-relaxed max-w-3xl mb-4 ${alignClass} ${marginClass}`}>{block.content}</p>;
        case 'image':
            const imageElement = <img src={block.content} alt="Custom content" className={`rounded-lg shadow-lg max-w-full h-auto mb-4 ${marginClass}`} />;
            if (block.link) {
                return <a href={block.link} target="_blank" rel="noopener noreferrer">{imageElement}</a>;
            }
            return imageElement;
        case 'video':
            return (
                <div className="aspect-video max-w-4xl mx-auto mb-4">
                    <VideoPlayer src={block.content} />
                </div>
            );
        case 'button':
            return (
                 <div className={alignClass}>
                    <a
                        href={block.link || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block py-3 px-8 bg-brand-accent text-black font-bold rounded-lg shadow-lg hover:bg-brand-accent-hover transform hover:scale-105 transition-all mb-4`}
                    >
                        {block.content}
                    </a>
                 </div>
            );
        default:
            return null;
    }
};

const CustomSectionRenderer: React.FC = () => {
    const { sections } = useCustomSection();

    if (!sections || sections.length === 0) {
        return null;
    }

    return (
        <>
            {sections.map(section => {
                if (!section.isEnabled || section.blocks.length === 0) {
                    return null;
                }

                return (
                    <div key={section.id} className="bg-brand-purple/50 p-8 rounded-lg shadow-lg mt-12">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-brand-accent">{section.title}</h1>
                        </div>
                        <div className="space-y-6">
                            {section.blocks.map(block => (
                                <div key={block.id}>
                                    {renderBlock(block)}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}
        </>
    );
};

export default CustomSectionRenderer;
