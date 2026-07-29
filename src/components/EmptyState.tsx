import React from 'react';
import { Compass, Sparkles, MapPin, Calendar, CheckCircle2 } from 'lucide-react';

export const EmptyState: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto py-12 px-6 text-center space-y-6">
      <div className="relative inline-block">
        <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-3xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-xl shadow-blue-500/20">
          <Compass className="w-10 h-10 sm:w-12 sm:h-12 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1 p-2 rounded-xl bg-amber-400 text-slate-900 shadow-md">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
          Where would you like to go?
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          Type your desired destination, trip duration, or travel interests above. Our AI travel engine will generate a structured, editable day-by-day itinerary.
        </p>
      </div>

      {/* Feature Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-left">
        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1">
          <div className="flex items-center space-x-1.5 text-blue-600 dark:text-blue-400 font-semibold text-xs">
            <Calendar className="w-4 h-4" />
            <span>Structured Days</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Expand/collapse days, remove stops, or reorder activities.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1">
          <div className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 font-semibold text-xs">
            <MapPin className="w-4 h-4" />
            <span>Categorized Stops</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Food, culture, outdoors, and transit with color-coded badges.
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm space-y-1">
          <div className="flex items-center space-x-1.5 text-emerald-600 dark:text-emerald-400 font-semibold text-xs">
            <CheckCircle2 className="w-4 h-4" />
            <span>Strict Validation</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Zero chatbot text blobs. Pure structured JSON schema guaranteed.
          </p>
        </div>
      </div>
    </div>
  );
};
