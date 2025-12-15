import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { loadNews, loadBlogPost } from '../utils/contentLoader';
import { NewsItem } from '../types';

const NewsDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [newsItem, setNewsItem] = useState<NewsItem | null>(null);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    // 1. Load the list to find the metadata
    loadNews().then(async (items) => {
      const item = items.find(i => i.id === id);
      if (item && item.markdownFile) {
        setNewsItem(item);
        // 2. Load the markdown content
        try {
          const md = await loadBlogPost(item.markdownFile);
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

  if (loading) return <div className="p-10 text-center">Loading post...</div>;
  
  if (error || !newsItem) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="animate-fade-in bg-white dark:bg-academic-950 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 transition-colors"
        >
          <ArrowLeft size={18} className="mr-2" />
          Back to Home
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 mb-4">
             <Calendar size={16} />
             {newsItem.date}
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white leading-tight">
            {newsItem.title}
          </h1>
        </header>

        {/* Content */}
        <article className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-a:text-primary-600 dark:prose-a:text-primary-400 text-gray-700 dark:text-gray-300">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>

        {/* Photo Gallery */}
        {newsItem.images && newsItem.images.length > 0 && (
          <div className="mt-12 space-y-8">
            <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-academic-800 pb-2">
              Photos
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {newsItem.images.map((img, index) => (
                <div key={index} className="rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-academic-800">
                  <img 
                    src={img} 
                    alt={`Gallery image ${index + 1}`} 
                    className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsDetail;