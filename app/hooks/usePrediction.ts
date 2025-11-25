'use client';

import { useState } from 'react';

export interface PredictionResponse {
  diabetes_prob: number;
  diabetes_risk: string;
  heart_prob: number;
  heart_risk: string;
  hypertension_prob: number;
  hypertension_risk: string;
  recommendations: string;
}

export interface PredictionError {
  message: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://192.168.1.6:8000';

export function usePrediction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const predict = async (patientData: any): Promise<PredictionResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData),
      });

      if (!response.ok) {
        throw new Error(
          `API Error: ${response.status} ${response.statusText}`
        );
      }

      const data: PredictionResponse = await response.json();
      return data;
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred during prediction';
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { predict, loading, error };
}
