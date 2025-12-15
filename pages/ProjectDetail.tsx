import React, { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, CircleDashed } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { loadProjects, loadProjectPost } from '../utils/contentLoader';
import { Project } from '../types';

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    loadProjects().then(async (items) => {
      const item = items.find(i => i.id === id);
      if (item && item.markdownFile) {
        setProject(item);
        try {
          const md = await loadProjectPost(item.markdownFile);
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

  if (loading) return <div className="p-20 text-center text-gray-500">Loading project...</div>;
  if (error || !project) return <Navigate to="/research" replace />;

  return (
    <div className="animate-fade-in bg-white dark:bg-academic-950 min-h-screen">
      
      {/* Hero Header with Image Background */}
      <div className="relative h-64 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gray-900/60 z-10"></div>
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 z-20 flex flex-col justify-end pb-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <Link 
            to="/research" 
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={18} className="mr-2" />
            Back to Research
          </Link>
          <div className="flex items-center gap-3 mb-4">
             <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-white/20 bg-white/10 text-white backdrop-blur-sm`}>
                {project.status === 'Ongoing' ? (
                  <CircleDashed size={12} className="mr-1.5 animate-spin-slow" />
                ) : (
                  <CheckCircle size={12} className="mr-1.5" />
                )}
                {project.status}
              </span>
              <span className="text-white/80 text-sm font-medium tracking-wide uppercase">{project.role}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-2 leading-tight">
            {project.title}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Technologies Stack */}
        <div className="mb-10 pb-10 border-b border-gray-100 dark:border-academic-800">
           <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Technologies & Methods</h3>
           <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span 
                  key={tech} 
                  className="px-3 py-1.5 bg-gray-100 dark:bg-academic-800 text-gray-700 dark:text-gray-200 text-sm rounded-md font-medium"
                >
                  {tech}
                </span>
              ))}
           </div>
        </div>

        {/* Markdown Content */}
        <article className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-a:text-primary-600 dark:prose-a:text-primary-400 text-gray-700 dark:text-gray-300 max-w-none">
          <ReactMarkdown>{content}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
};

export default ProjectDetail;