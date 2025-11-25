'use client';

import { PredictionResponse } from '../hooks/usePrediction';

interface ResultsDisplayProps {
  results: PredictionResponse;
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'low':
        return {
          badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-100 border-emerald-300 dark:border-emerald-700',
          bar: 'bg-emerald-500',
          light: 'bg-emerald-50 dark:bg-emerald-900/20'
        };
      case 'medium':
        return {
          badge: 'bg-amber-100 dark:bg-amber-900/40 text-amber-900 dark:text-amber-100 border-amber-300 dark:border-amber-700',
          bar: 'bg-amber-500',
          light: 'bg-amber-50 dark:bg-amber-900/20'
        };
      case 'high':
        return {
          badge: 'bg-red-100 dark:bg-red-900/40 text-red-900 dark:text-red-100 border-red-300 dark:border-red-700',
          bar: 'bg-red-500',
          light: 'bg-red-50 dark:bg-red-900/20'
        };
      default:
        return {
          badge: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-100',
          bar: 'bg-gray-500',
          light: 'bg-gray-50 dark:bg-gray-900/20'
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Disease Risk Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Diabetes Card */}
        <DiseaseCard
          title="Diabetes"
          icon="🩺"
          probability={results.diabetes_prob}
          risk={results.diabetes_risk}
          colors={getRiskColor(results.diabetes_risk)}
        />

        {/* Heart Disease Card */}
        <DiseaseCard
          title="Heart Disease"
          icon="❤️"
          probability={results.heart_prob}
          risk={results.heart_risk}
          colors={getRiskColor(results.heart_risk)}
        />

        {/* Hypertension Card */}
        <DiseaseCard
          title="Hypertension"
          icon="🩹"
          probability={results.hypertension_prob}
          risk={results.hypertension_risk}
          colors={getRiskColor(results.hypertension_risk)}
        />
      </div>

      {/* AI Recommendations - Full Width */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/30 dark:to-blue-900/30 border-l-4 border-indigo-600 rounded-xl p-8 shadow-lg">
        <div className="flex items-start gap-4">
          <div className="text-4xl flex-shrink-0">💡</div>
          <div className="flex-grow">
            <h3 className="text-2xl font-bold text-indigo-900 dark:text-indigo-100 mb-4">
              AI Healthcare Recommendations
            </h3>
            <div className="prose dark:prose-invert max-w-none prose-p:text-gray-700 dark:prose-p:text-gray-200 prose-headings:text-gray-900 dark:prose-headings:text-gray-100 prose-strong:text-gray-900 dark:prose-strong:text-gray-100">
              <div className="text-indigo-800 dark:text-indigo-200 whitespace-pre-wrap leading-relaxed text-base max-h-96 overflow-y-auto pr-4">
                {results.recommendations}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Assessment Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700">
        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <span className="text-2xl">📊</span>
          Risk Assessment Summary
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Diabetes Risk</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {(results.diabetes_prob * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 capitalize">
              {results.diabetes_risk} Risk
            </p>
          </div>
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Heart Disease Risk</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              {(results.heart_prob * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 capitalize">
              {results.heart_risk} Risk
            </p>
          </div>
          <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Hypertension Risk</p>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
              {(results.hypertension_prob * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-1 capitalize">
              {results.hypertension_risk} Risk
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DiseaseCardProps {
  title: string;
  icon: string;
  probability: number;
  risk: string;
  colors: {
    badge: string;
    bar: string;
    light: string;
  };
}

function DiseaseCard({
  title,
  icon,
  probability,
  risk,
  colors,
}: DiseaseCardProps) {
  const percentage = (probability * 100).toFixed(1);

  return (
    <div className={`${colors.light} rounded-xl p-6 border border-opacity-30 shadow-lg hover:shadow-xl transition-shadow`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{icon}</span>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            {title}
          </h3>
        </div>
      </div>

      {/* Risk Badge */}
      <div className="mb-4">
        <span
          className={`inline-block px-4 py-2 rounded-full font-bold text-sm border ${colors.badge}`}
        >
          {risk.toUpperCase()} RISK
        </span>
      </div>

      {/* Probability Display */}
      <div className="mb-4">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide">
            Risk Probability
          </span>
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {percentage}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${colors.bar}`}
            style={{ width: `${probability * 100}%` }}
          />
        </div>
      </div>

      {/* Risk Interpretation */}
      <div className="text-xs text-gray-600 dark:text-gray-400 pt-2 border-t border-gray-300 dark:border-gray-600">
        {risk.toLowerCase() === 'low' && (
          <p>✓ Probability below 30% - Consider routine health checkups</p>
        )}
        {risk.toLowerCase() === 'medium' && (
          <p>⚠ Probability 30-70% - Consult healthcare provider for evaluation</p>
        )}
        {risk.toLowerCase() === 'high' && (
          <p>⚠ Probability above 70% - Immediate medical consultation recommended</p>
        )}
      </div>
    </div>
  );
}
