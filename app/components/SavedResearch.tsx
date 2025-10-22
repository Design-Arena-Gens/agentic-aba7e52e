'use client';

import { useState } from 'react';
import { Bookmark, Trash2, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

interface SavedItem {
  id: string;
  title: string;
  source: string;
  date: string;
  url: string;
}

const mockSavedItems: SavedItem[] = [
  {
    id: '1',
    title: 'Transformer Models in NLP',
    source: 'arXiv',
    date: '2024-10-12',
    url: '#'
  },
  {
    id: '2',
    title: 'AI Ethics Framework',
    source: 'IEEE',
    date: '2024-10-08',
    url: '#'
  },
  {
    id: '3',
    title: 'Computer Vision Advances',
    source: 'ACM',
    date: '2024-09-25',
    url: '#'
  }
];

export default function SavedResearch() {
  const [savedItems, setSavedItems] = useState<SavedItem[]>(mockSavedItems);
  const [isExpanded, setIsExpanded] = useState(true);

  const removeItem = (id: string) => {
    setSavedItems(savedItems.filter(item => item.id !== id));
  };

  const exportSaved = () => {
    console.log('Exporting saved items...');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bookmark className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">
              Saved Items
            </h2>
            <span className="text-sm text-gray-500">({savedItems.length})</span>
          </div>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
            aria-label={isExpanded ? 'Collapse saved items' : 'Expand saved items'}
            aria-expanded={isExpanded}
          >
            {isExpanded ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <>
          <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
            {savedItems.length === 0 ? (
              <div className="p-6 text-center text-gray-500 text-sm">
                No saved items yet. Save research items to access them later.
              </div>
            ) : (
              savedItems.map((item) => (
                <div key={item.id} className="p-3 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <span>{item.source}</span>
                        <span>•</span>
                        <span>{new Date(item.date).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                        aria-label="Open in new tab"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors focus:outline-none focus:ring-2 focus:ring-red-500"
                        aria-label="Remove saved item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {savedItems.length > 0 && (
            <div className="p-3 border-t border-gray-200">
              <button
                onClick={exportSaved}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors text-sm font-medium"
              >
                Export Saved Items
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
