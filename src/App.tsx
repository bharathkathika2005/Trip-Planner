import React, { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTripGenerator } from './hooks/useTripGenerator';
import { TripData } from './types';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { ItineraryView } from './components/ItineraryView';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { ErrorDisplay } from './components/ErrorDisplay';
import { EmptyState } from './components/EmptyState';

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('trip_planner_dark_mode', false);
  const [savedTrips, setSavedTrips] = useLocalStorage<TripData[]>('trip_planner_saved_trips', []);

  const {
    isLoading,
    error,
    isTimeout,
    tripData,
    generateTrip,
    retryLastPrompt,
    setTripData,
    resetError,
  } = useTripGenerator();

  // Apply dark mode class to HTML root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSaveTrip = (tripToSave: TripData) => {
    setSavedTrips((prev) => {
      const existsIndex = prev.findIndex((t) => t.tripName === tripToSave.tripName);
      if (existsIndex >= 0) {
        const updated = [...prev];
        updated[existsIndex] = tripToSave;
        return updated;
      }
      return [tripToSave, ...prev];
    });
  };

  const handleSelectSavedTrip = (saved: TripData) => {
    resetError();
    setTripData(saved);
  };

  const handleNewTrip = () => {
    resetError();
    setTripData(null);
  };

  const handleRefineTrip = (refinementPrompt: string) => {
    if (!tripData) return;
    generateTrip(refinementPrompt, tripData);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        savedTrips={savedTrips}
        onSelectSavedTrip={handleSelectSavedTrip}
        onNewTrip={handleNewTrip}
        currentTrip={tripData}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        {/* Input Form Section */}
        <InputForm
          onSubmit={(p) => generateTrip(p, null)}
          isLoading={isLoading}
          currentTrip={tripData}
          onRefine={handleRefineTrip}
        />

        {/* Dynamic Display Area */}
        {error ? (
          <ErrorDisplay
            error={error}
            isTimeout={isTimeout}
            onRetry={retryLastPrompt}
            onReset={resetError}
          />
        ) : isLoading ? (
          <LoadingSkeleton />
        ) : tripData ? (
          <ItineraryView
            trip={tripData}
            onUpdateTrip={(updated) => setTripData(updated)}
            onSaveTrip={handleSaveTrip}
            onRefineTrip={handleRefineTrip}
            isRefining={isLoading}
          />
        ) : (
          <EmptyState />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            Trip Planner AI — Internship Submission Project (~8 hours limit)
          </div>
          <div className="flex items-center space-x-3">
            <span>Server Proxy Active</span>
            <span>•</span>
            <span>AbortController Guard</span>
            <span>•</span>
            <span>Strict Schema</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
