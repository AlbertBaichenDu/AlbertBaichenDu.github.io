import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Github, Mail, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { loadProfile, loadBio, loadNews } from '../utils/contentLoader';
import { ProfileConfig, NewsItem } from '../types';
import { INITIAL_PROFILE } from '../constants';

const Home: React.FC = () => {
  const [profile, setProfile] = useState<ProfileConfig>(INITIAL_PROFILE);
  const [bio, setBio] = useState<string>('');
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    loadProfile().then(setProfile).catch(console.error);
    loadBio().then(setBio).catch(console.error);
    loadNews().then(setNews).catch(console.error);
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-white dark:bg-academic-900 py-16 md:py-24 border-b border-gray-200 dark:border-academic-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block p-2 rounded-full bg-primary-50 dark:bg-academic-800 mb-8">
            <img 
              src="./assets/images/profile.svg" 
              alt={profile.name} 
              className="w-56 h-56 md:w-64 md:h-64 rounded-full object-cover border-4 border-white dark:border-academic-700 shadow-xl mx-auto"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            {profile.name}
          </h1>
          <p className="text-xl text-primary-600 dark:text-primary-400 font-medium mb-2">{profile.title}</p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">{profile.affiliation}</p>
          
          <div className="prose prose-lg dark:prose-invert mx-auto text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl text-justify">
             {/* Using ReactMarkdown here so you can use bold/links in your bio.md */}
            <ReactMarkdown>{bio}</ReactMarkdown>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {profile.social.scholar && (
              <a 
                href={profile.social.scholar}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-gray-50 dark:bg-academic-800 border border-gray-200 dark:border-academic-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-academic-700 hover:border-gray-300 dark:hover:border-academic-600 transition-all shadow-sm flex items-center gap-2"
              >
                <svg className="w-5 h-5 text-[#4285F4]" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
                </svg>
                Google Scholar
              </a>
            )}
            
            {profile.social.github && (
              <a 
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-gray-50 dark:bg-academic-800 border border-gray-200 dark:border-academic-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-academic-700 hover:border-gray-300 dark:hover:border-academic-600 transition-all shadow-sm flex items-center gap-2"
              >
                <Github size={20} className="text-gray-900 dark:text-white" />
                GitHub
              </a>
            )}

            {profile.social.orcid && (
              <a 
                href={profile.social.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-gray-50 dark:bg-academic-800 border border-gray-200 dark:border-academic-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-academic-700 hover:border-gray-300 dark:hover:border-academic-600 transition-all shadow-sm flex items-center gap-2"
              >
                <svg className="w-5 h-5 text-[#A6CE39]" viewBox="0 0 24 24" fill="currentColor">
                   <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.3 0 5.7 2.653 5.7 6.608s-2.503 6.443-5.5 6.443h-4.1V7.416zm1.444 1.303v8.739h2.556c2.4 0 4.1-1.637 4.1-5.127 0-3.155-1.571-4.915-4-4.915h-2.656z" />
                </svg>
                ORCID
              </a>
            )}

            {profile.social.email && (
              <a 
                href={profile.social.email}
                className="px-5 py-2.5 bg-gray-50 dark:bg-academic-800 border border-gray-200 dark:border-academic-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-academic-700 hover:border-gray-300 dark:hover:border-academic-600 transition-all shadow-sm flex items-center gap-2"
              >
                <Mail size={20} className="text-gray-600 dark:text-gray-300" />
                Email
              </a>
            )}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-16 bg-academic-50 dark:bg-academic-950 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white">Recent News</h2>
            <span className="h-px flex-grow bg-gray-200 dark:bg-academic-800 ml-6"></span>
          </div>

          <div className="grid gap-6">
            {news.map((item) => {
              const hasBlog = !!item.markdownFile;
              const className = `bg-white dark:bg-academic-900 p-6 rounded-xl border border-gray-100 dark:border-academic-800 shadow-sm transition-all duration-200 relative group
                ${hasBlog ? 'hover:shadow-md hover:border-primary-200 dark:hover:border-primary-800 cursor-pointer' : ''}`;

              const content = (
                <>
                  <div className="flex items-start md:items-center flex-col md:flex-row gap-4">
                    <div className="flex-shrink-0 flex items-center text-sm font-medium text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-academic-800 px-3 py-1 rounded-full border border-gray-100 dark:border-academic-700">
                      <Calendar size={14} className="mr-1.5" />
                      {item.date}
                    </div>
                    <div className="flex-grow">
                      <h3 className={`text-lg font-semibold mb-1 ${hasBlog ? 'text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400' : 'text-gray-900 dark:text-gray-100'}`}>
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.summary}</p>
                    </div>
                    {hasBlog && (
                      <div className="hidden md:flex flex-shrink-0 text-gray-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                        <ArrowRight size={20} />
                      </div>
                    )}
                  </div>
                  {hasBlog && (
                    <div className="md:hidden mt-4 flex items-center text-sm font-medium text-primary-600 dark:text-primary-400">
                      Read more <ArrowRight size={14} className="ml-1" />
                    </div>
                  )}
                </>
              );

              if (hasBlog) {
                return (
                  <Link 
                    key={item.id} 
                    to={`/news/${item.id}`}
                    className={className}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <div 
                  key={item.id} 
                  className={className}
                >
                  {content}
                </div>
              );
            })}
            {news.length === 0 && (
              <p className="text-gray-500 italic">Loading news...</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;