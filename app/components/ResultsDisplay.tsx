'use client';

import { useState } from 'react';
import { Calendar, ExternalLink, Bookmark, BookmarkCheck, ChevronDown, ChevronUp, Info } from 'lucide-react';

interface ResearchItem {
  id: string;
  title: string;
  source: string;
  date: string;
  relevance: number;
  summary: string;
  url: string;
  saved: boolean;
}

const mockResults: ResearchItem[] = [
  {
    id: '1',
    title: 'Advances in Neural Network Architectures for Natural Language Processing',
    source: 'arXiv',
    date: '2024-10-15',
    relevance: 95,
    summary: 'This paper presents novel approaches to transformer architectures that improve performance on various NLP tasks while reducing computational requirements.',
    url: '#',
    saved: false
  },
  {
    id: '2',
    title: 'Machine Learning Applications in Healthcare: A Comprehensive Review',
    source: 'Nature',
    date: '2024-10-10',
    relevance: 88,
    summary: 'A systematic review of machine learning techniques applied to medical diagnosis, treatment planning, and patient outcome prediction.',
    url: '#',
    saved: false
  },
  {
    id: '3',
    title: 'Ethical Considerations in AI Development and Deployment',
    source: 'IEEE',
    date: '2024-09-28',
    relevance: 82,
    summary: 'Explores the ethical frameworks necessary for responsible AI development, including bias mitigation and transparency requirements.',
    url: '#',
    saved: false
  },
  {
    id: '4',
    title: 'Deep Learning for Computer Vision: Recent Breakthroughs',
    source: 'ACM',
    date: '2024-09-20',
    relevance: 79,
    summary: 'Reviews recent advances in convolutional neural networks and vision transformers for image recognition and object detection tasks.',
    url: '#',
    saved: false
  }
];

type FilterType = 'all' | 'recent' | 'older';
type SortType = 'relevance' | 'date' | 'source';

export default function ResultsDisplay() {
  const [results, setResults] = useState<ResearchItem[]>(mockResults);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());
  const [dateFilter, setDateFilter] = useState<FilterType>('all');
  const [sortBy, setSortBy] = useState<SortType>('relevance');
  const [showTooltip, setShowTooltip] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const toggleSave = (id: string) => {
    setResults(results.map(item => 
      item.id === id ? { ...item, saved: !item.saved } : item
    ));
  };

  const getFilteredAndSortedResults = () => {
    let filtered = [...results];

    if (dateFilter === 'recent') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      filtered = filtered.filter(item => new Date(item.date) >= thirtyDaysAgo);
    } else if (dateFilter === 'older') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      filtered = filtered.filter(item => new Date(item.date) < thirtyDaysAgo);
    }

    filtered.sort((a, b) => {
      if (sortBy === 'relevance') {
        return b.relevance - a.relevance;
      } else if (sortBy === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return a.source.localeCompare(b.source);
      }
    });

    return filtered;
  };

  const displayResults = getFilteredAndSortedResults();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Filters Header */}
      <div className="border-b border-gray-200 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Research Results ({displayResults.length})
          </h2>
          
          <div className="flex flex-wrap items-center gap-3">
            {/* Date Filter */}
            <div className="relative">
              <div 
                className="relative"
                onMouseEnter={() => setShowTooltip('date')}
                onMouseLeave={() => setShowTooltip(null)}
              >
                <Info className="absolute -right-5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                {showTooltip === 'date' && (
                  <div className="absolute z-20 -top-10 right-0 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                    Filter by publication date
                  </div>
                )}
              </div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as FilterType)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                aria-label="Filter by date"
              >
                <option value="all">All Dates</option>
                <option value="recent">Last 30 Days</option>
                <option value="older">Older than 30 Days</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="relative">
              <div 
                className="relative"
                onMouseEnter={() => setShowTooltip('sort')}
                onMouseLeave={() => setShowTooltip(null)}
              >
                <Info className="absolute -right-5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                {showTooltip === 'sort' && (
                  <div className="absolute z-20 -top-10 right-0 bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap">
                    Sort results by criteria
                  </div>
                )}
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortType)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 bg-white"
                aria-label="Sort results"
              >
                <option value="relevance">Sort by Relevance</option>
                <option value="date">Sort by Date</option>
                <option value="source">Sort by Source</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="divide-y divide-gray-200">
        {displayResults.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            No results found. Try adjusting your filters or search query.
          </div>
        ) : (
          displayResults.map((item) => (
            <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleExpand(item.id)}
                      className="mt-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={expandedItems.has(item.id) ? 'Collapse item' : 'Expand item'}
                      aria-expanded={expandedItems.has(item.id)}
                    >
                      {expandedItems.has(item.id) ? (
                        <ChevronUp className="h-5 w-5" />
                      ) : (
                        <ChevronDown className="h-5 w-5" />
                      )}
                    </button>
                    <div className="flex-1">
                      <h3 className="text-base font-medium text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-2">
                        <span className="inline-flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(item.date).toLocaleDateString()}
                        </span>
                        <span className="font-medium">{item.source}</span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {item.relevance}% relevant
                        </span>
                      </div>
                      {expandedItems.has(item.id) && (
                        <p className="text-sm text-gray-700 mt-3 leading-relaxed">
                          {item.summary}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleSave(item.id)}
                    className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      item.saved 
                        ? 'text-blue-600 hover:text-blue-700 bg-blue-50' 
                        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                    }`}
                    aria-label={item.saved ? 'Remove from saved' : 'Save item'}
                  >
                    {item.saved ? (
                      <BookmarkCheck className="h-5 w-5" />
                    ) : (
                      <Bookmark className="h-5 w-5" />
                    )}
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Open in new tab"
                  >
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Export Button */}
      {displayResults.length > 0 && (
        <div className="border-t border-gray-200 p-4">
          <button
            onClick={() => console.log('Exporting results...')}
            className="w-full sm:w-auto px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors font-medium"
          >
            Export Results
          </button>
        </div>
      )}
    </div>
  );
}
