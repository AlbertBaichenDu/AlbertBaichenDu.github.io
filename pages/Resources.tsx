import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Library, Code, Terminal, BookOpen, ArrowRight } from 'lucide-react';
import { loadResources } from '../utils/contentLoader';
import { Resource } from '../types';

const Resources: React.FC = () => {
  const [resources, setResources] = useState<Resource[]>([]);

  useEffect(() => {
    loadResources().then(setResources).catch(console.error);
  }, []);

  const getIcon = (type: string) => {
    switch(type) {
      case 'Tutorial': return <BookOpen size={20} />;
      case 'Tool': return <Terminal size={20} />;
      case 'Hack': return <Code size={20} />;
      default: return <Library size={20} />;
    }
  };

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">Resources</h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl">
          A collection of tutorials, open-source tools, and technical guides I've developed to assist with linguistic research and data analysis.
        </p>
      </div>

      <div className="grid gap-6">
        {resources.map((resource) => {
          const content = (
            <div className="bg-white dark:bg-academic-900 p-6 rounded-xl border border-gray-200 dark:border-academic-800 shadow-sm hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-200 flex flex-col md:flex-row gap-6 group cursor-pointer hover:shadow-md">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-lg bg-primary-50 dark:bg-academic-800 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                  {getIcon(resource.type)}
                </div>
              </div>
              
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-2">
                   <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {resource.title}
                   </h3>
                   <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-academic-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-academic-700">
                     {resource.type}
                   </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                  {resource.description}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                   {resource.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-gray-50 dark:bg-academic-800 text-gray-500 dark:text-gray-400 rounded-md">
                        #{tag}
                      </span>
                   ))}
                   <div className="ml-auto text-primary-600 dark:text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center text-sm font-medium">
                      View Resource <ArrowRight size={16} className="ml-1" />
                   </div>
                </div>
              </div>
            </div>
          );

          if (resource.markdownFile) {
            return <Link key={resource.id} to={`/resources/${resource.id}`}>{content}</Link>;
          } else if (resource.link) {
            return <a key={resource.id} href={resource.link} target="_blank" rel="noopener noreferrer">{content}</a>;
          }
          return <div key={resource.id}>{content}</div>;
        })}
      </div>
    </div>
  );
};

export default Resources;