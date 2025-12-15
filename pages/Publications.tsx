import React, { useState, useMemo, useEffect } from 'react';
import { FileText, Download, ExternalLink, Filter, Search } from 'lucide-react';
import { loadPublications } from '../utils/contentLoader';
import { Publication } from '../types';

const Publications: React.FC = () => {
  const [publications, setPublications] = useState<Publication[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPublications()
      .then((data) => {
        setPublications(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const tags = new Set<string>(['All']);
    publications.forEach(pub => pub.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags).sort();
  }, [publications]);

  const filteredPublications = useMemo(() => {
    return publications.filter(pub => {
      const matchesTag = selectedTag === 'All' || pub.tags.includes(selectedTag);
      const matchesSearch = pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            pub.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            pub.year.toString().includes(searchQuery);
      return matchesTag && matchesSearch;
    }).sort((a, b) => b.year - a.year);
  }, [selectedTag, searchQuery, publications]);

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">Publications</h1>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
          A collection of peer-reviewed conference papers, journal articles, and workshops.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-academic-900 p-6 rounded-xl border border-gray-200 dark:border-academic-800 shadow-sm mb-10 sticky top-20 z-40 transition-colors duration-200">
        
        {/* Search Bar - Full Width Row */}
        <div className="mb-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={20} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search publications by title, author, year, or abstract..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-lg border border-gray-300 dark:border-academic-700 bg-gray-50 dark:bg-academic-950 text-gray-900 dark:text-white text-base focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all shadow-sm placeholder-gray-500"
            />
          </div>
        </div>

        {/* Tags Row */}
        <div className="flex items-center gap-3">
          <Filter size={18} className="text-gray-400 flex-shrink-0" />
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedTag === tag 
                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' 
                    : 'bg-gray-100 dark:bg-academic-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-academic-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* List */}
      <div className="space-y-6">
        {loading && <p className="text-center text-gray-500">Loading publications...</p>}
        
        {!loading && filteredPublications.length > 0 ? (
          filteredPublications.map((pub) => (
            <div key={pub.id} className="bg-white dark:bg-academic-900 p-6 rounded-xl border border-gray-200 dark:border-academic-800 shadow-sm hover:border-primary-300 dark:hover:border-primary-700 transition-colors group">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-700 dark:group-hover:text-primary-400 transition-colors">
                    {pub.title}
                  </h3>
                  <div className="text-gray-700 dark:text-gray-300 mb-2 font-medium">
                    {pub.authors.map((author, idx) => (
                      <span key={idx} className={author.includes("Vance") ? "font-bold text-gray-900 dark:text-white underline decoration-gray-300 dark:decoration-gray-600 underline-offset-4" : ""}>
                        {author}{idx < pub.authors.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <span className="font-serif italic bg-primary-50 dark:bg-academic-800 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded border border-primary-100 dark:border-academic-700">
                      {pub.venue}
                    </span>
                    <span className="font-semibold">{pub.year}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                    {pub.abstract}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pub.tags.map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-academic-800 text-gray-600 dark:text-gray-300 rounded border border-gray-100 dark:border-academic-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 border-t border-gray-100 dark:border-academic-800 pt-4 mt-2">
                {pub.pdf && (
                  <a href={pub.pdf} className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    <Download size={16} className="mr-1.5" /> PDF
                  </a>
                )}
                {pub.link && (
                  <a href={pub.link} className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <ExternalLink size={16} className="mr-1.5" /> Publisher Link
                  </a>
                )}
                <button className="flex items-center text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors ml-auto">
                   <FileText size={16} className="mr-1.5" /> BibTeX
                </button>
              </div>
            </div>
          ))
        ) : !loading && (
          <div className="text-center py-20 text-gray-500 dark:text-gray-400 bg-white dark:bg-academic-900 rounded-xl border border-dashed border-gray-300 dark:border-academic-700">
            No publications found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Publications;