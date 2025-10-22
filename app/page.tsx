import SearchBar from './components/SearchBar';
import ResultsDisplay from './components/ResultsDisplay';
import SavedResearch from './components/SavedResearch';
import SettingsPanel from './components/SettingsPanel';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-semibold text-gray-900">Research Agent Dashboard</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column - Search and Results */}
          <div className="lg:col-span-3 space-y-8">
            <SearchBar />
            <ResultsDisplay />
          </div>

          {/* Right Column - Saved Items and Settings */}
          <div className="lg:col-span-1 space-y-8">
            <SavedResearch />
            <SettingsPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
