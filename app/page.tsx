'use client';

import { useState } from 'react';
import PredictionForm from './components/PredictionForm';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { usePrediction, PredictionResponse } from './hooks/usePrediction';

export default function Home() {
  const [results, setResults] = useState<PredictionResponse | null>(null);
  const { predict, loading, error } = usePrediction();

  const handleSubmit = async (formData: any) => {
    const result = await predict(formData);
    if (result) {
      setResults(result);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚕️</span>
            <div>
              <h1 className="text-3xl font-bold">MedPredict AI</h1>
              <p className="text-blue-100 text-sm">Healthcare Risk Assessment Platform</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Error Display */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-lg">
              <p className="text-red-800 font-semibold flex items-center gap-2">
                <span>⚠️</span> {error}
              </p>
            </div>
          )}

          {/* Full Width Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Form Section - Takes 3 columns */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-xl shadow-md border border-blue-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📋</span>
                    <div>
                      <h2 className="text-2xl font-bold">Patient Data</h2>
                      <p className="text-blue-100 text-sm">Enter patient information for risk assessment</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <PredictionForm onSubmit={handleSubmit} isLoading={loading} />
                </div>
              </div>
            </div>

            {/* Results Section - Takes 2 columns */}
            <div className="lg:col-span-2">
              {loading ? (
                <div className="bg-white rounded-xl shadow-md border border-blue-100 p-8">
                  <LoadingSpinner />
                </div>
              ) : results ? (
                <div className="bg-white rounded-xl shadow-md border border-blue-100 overflow-hidden">
                  <ResultsDisplay results={results} />
                </div>
              ) : (
                <div className="bg-white rounded-xl shadow-md border border-blue-100 p-8 text-center">
                  <div className="text-5xl mb-4">📊</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Results</h3>
                  <p className="text-gray-600 text-sm">
                    Enter patient data and click predict to view risk assessment results
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
