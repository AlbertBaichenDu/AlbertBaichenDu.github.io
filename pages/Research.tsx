import React, { useEffect, useState } from 'react';
import { AudioLines, CheckCircle, CircleDashed, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { loadProjects } from '../utils/contentLoader';
import { Project } from '../types';

const Research: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    loadProjects().then(setProjects).catch(console.error);
  }, []);

  return (
    <div className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">Research Projects</h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          An overview of current and past research initiatives currently undertaken by the lab.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => {
          const content = (
            <div className="bg-white dark:bg-academic-900 rounded-xl overflow-hidden border border-gray-200 dark:border-academic-800 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3">
                   <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                      project.status === 'Ongoing' 
                        ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 border-green-200 dark:border-green-800' 
                        : 'bg-gray-100 dark:bg-academic-700 text-gray-800 dark:text-gray-200 border-gray-200 dark:border-academic-600'
                    }`}>
                      {project.status === 'Ongoing' ? (
                        <CircleDashed size={12} className="mr-1.5 animate-spin-slow" />
                      ) : (
                        <CheckCircle size={12} className="mr-1.5" />
                      )}
                      {project.status}
                    </span>
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                   <AudioLines size={16} className="text-primary-500 dark:text-primary-400" />
                   <span className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">{project.role}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                <div className="border-t border-gray-100 dark:border-academic-800 pt-4 mt-auto">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2 py-1 bg-gray-50 dark:bg-academic-800 text-gray-600 dark:text-gray-300 text-xs rounded-md border border-gray-100 dark:border-academic-700 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="text-xs text-gray-400 flex items-center">+{project.technologies.length - 3}</span>
                    )}
                  </div>
                  {project.markdownFile && (
                    <div className="flex items-center text-sm font-medium text-primary-600 dark:text-primary-400 mt-2">
                       Learn more <ArrowRight size={14} className="ml-1" />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );

          return project.markdownFile ? (
            <Link key={project.id} to={`/research/${project.id}`}>
              {content}
            </Link>
          ) : (
            <div key={project.id}>{content}</div>
          );
        })}
      </div>
    </div>
  );
};

export default Research;