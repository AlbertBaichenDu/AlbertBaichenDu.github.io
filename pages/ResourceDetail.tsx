import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Terminal, ExternalLink } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { loadResources, loadResourcePost } from '../utils/contentLoader';
import { Resource } from '../types';

const ResourceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [resource, setResource] = useState<Resource | null>(null);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadResources().then(async (items) => {
      const item = items.find(i => i.id === id);
      if (item && item.markdownFile) {
        setResource(item);
        try {
          const md = await loadResourcePost(item.markdownFile);
          setContent(md);
        } catch (e) {
          console.error(e);
          setError(true);
        }
      } else {
        setError(true);
      }
      setLoading(false);
    });
  }, [id]);

  if (loading) return <div className="p-20 text-center text-gray-500">Loading resource...</div>;
  if (error || !resource) return <Navigate to="/resources" replace />;

  return (
    <div className="animate-fade-in bg-white dark:bg-academic-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <Link 
          to="/resources" 
          className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Resources
        </Link>

        <div className="border-b border-gray-200 dark:border-academic-800 pb-8 mb-10">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
               <Terminal size={24} />
             </div>
             <span className="font-semibold text-primary-600 dark:text-primary-400 tracking-wide uppercase text-sm">
               {resource.type}
             </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
            {resource.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            {resource.description}
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            {resource.link && (
               <a 
                 href={resource.link} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-flex items-center px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors"
               >
                 <ExternalLink size={16} className="mr-2" />
                 Open Project Link
               </a>
            )}
            <div className="flex gap-2">
              {resource.tags.map(tag => (
                <span key={tag} className="px-3 py-1.5 bg-gray-100 dark:bg-academic-800 text-gray-600 dark:text-gray-300 rounded-md text-sm border border-gray-200 dark:border-academic-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <article className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-pre:bg-gray-900 dark:prose-pre:bg-academic-900 prose-pre:border prose-pre:border-gray-800 text-gray-700 dark:text-gray-300 max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};

export default ResourceDetail;