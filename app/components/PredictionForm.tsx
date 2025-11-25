'use client';

import { useState } from 'react';

interface PredictionFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
}

export default function PredictionForm({ onSubmit, isLoading }: PredictionFormProps) {
  const [formData, setFormData] = useState({
    age: 35,
    sex: 1,
    male: 1,
    Pregnancies: 0,
    Glucose: 100,
    BloodPressure: 70,
    SkinThickness: 20,
    Insulin: 80,
    BMI: 25,
    DiabetesPedigreeFunction: 0.5,
    cp: 0,
    trestbps: 130,
    chol: 200,
    fbs: 0,
    restecg: 0,
    thalach: 150,
    exang: 0,
    oldpeak: 0,
    slope: 1,
    ca: 0,
    thal: 2,
    currentSmoker: 0,
    cigsPerDay: 0,
    BPMeds: 0,
    diabetes: 0,
    sysBP: 130,
    diaBP: 80,
    heartRate: 75,
    glucose: 100,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    const numValue = parseFloat(value) || 0;
    const newData = {
      ...formData,
      [name]: numValue,
    };
    // Sync sex fields
    if (name === 'sex') {
      newData.male = numValue;
    }
    // Reset pregnancies if male is selected
    if (name === 'sex' && numValue === 1) {
      newData.Pregnancies = 0;
    }
    setFormData(newData);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Demographics Section */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>👤</span> Demographics
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <InputField label="Age [age]" name="age" value={formData.age} onChange={handleChange} min="18" max="120" />
          <SelectField label="Sex [sex]" name="sex" value={formData.sex} onChange={handleSelectChange} options={[{ value: 0, label: 'Female' }, { value: 1, label: 'Male' }]} />
        </div>
      </div>

      {/* Diabetes Risk Factors */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>🩺</span> Diabetes Risk Factors
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {/* Only show Pregnancies if Female */}
          {formData.sex === 0 && (
            <SelectField label="Pregnancies [Pregnancies]" name="Pregnancies" value={formData.Pregnancies} onChange={handleSelectChange} options={[
              { value: 0, label: '0' },
              { value: 1, label: '1' },
              { value: 2, label: '2' },
              { value: 3, label: '3' },
              { value: 4, label: '4' },
              { value: 5, label: '5+' },
            ]} />
          )}
          <InputField label="Glucose [Glucose]" name="Glucose" value={formData.Glucose} onChange={handleChange} min="0" max="300" />
          <InputField label="Blood Pressure [BloodPressure]" name="BloodPressure" value={formData.BloodPressure} onChange={handleChange} min="0" max="200" />
          <InputField label="Skin Thickness [SkinThickness]" name="SkinThickness" value={formData.SkinThickness} onChange={handleChange} min="0" max="100" />
          <InputField label="Insulin [Insulin]" name="Insulin" value={formData.Insulin} onChange={handleChange} min="0" max="500" />
          <InputField label="BMI [BMI]" name="BMI" value={formData.BMI} onChange={handleChange} min="10" max="60" step="0.1" />
          <InputField label="Pedigree [DiabetesPedigreeFunction]" name="DiabetesPedigreeFunction" value={formData.DiabetesPedigreeFunction} onChange={handleChange} min="0" max="2" step="0.01" />
        </div>
      </div>

      {/* Heart Disease Risk Factors */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>❤️</span> Heart Disease Risk Factors
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Chest Pain Type [cp]" name="cp" value={formData.cp} onChange={handleSelectChange} options={[
            { value: 0, label: 'Typical Angina' },
            { value: 1, label: 'Atypical Angina' },
            { value: 2, label: 'Non-anginal Pain' },
            { value: 3, label: 'Asymptomatic' },
          ]} />
          <InputField label="Resting BP [trestbps]" name="trestbps" value={formData.trestbps} onChange={handleChange} min="0" max="250" />
          <InputField label="Cholesterol [chol]" name="chol" value={formData.chol} onChange={handleChange} min="0" max="500" />
          <SelectField label="Fasting BS > 120 [fbs]" name="fbs" value={formData.fbs} onChange={handleSelectChange} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} />
          <SelectField label="Resting ECG [restecg]" name="restecg" value={formData.restecg} onChange={handleSelectChange} options={[
            { value: 0, label: 'Normal' },
            { value: 1, label: 'ST-T Abnormality' },
            { value: 2, label: 'LV Hypertrophy' },
          ]} />
          <InputField label="Max HR [thalach]" name="thalach" value={formData.thalach} onChange={handleChange} min="50" max="220" />
          <SelectField label="Exercise Angina [exang]" name="exang" value={formData.exang} onChange={handleSelectChange} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} />
          <InputField label="ST Depression [oldpeak]" name="oldpeak" value={formData.oldpeak} onChange={handleChange} min="0" max="10" step="0.1" />
          <SelectField label="ST Slope [slope]" name="slope" value={formData.slope} onChange={handleSelectChange} options={[
            { value: 0, label: 'Upsloping' },
            { value: 1, label: 'Flat' },
            { value: 2, label: 'Downsloping' },
          ]} />
          <SelectField label="Vessels (0-4) [ca]" name="ca" value={formData.ca} onChange={handleSelectChange} options={[
            { value: 0, label: '0' },
            { value: 1, label: '1' },
            { value: 2, label: '2' },
            { value: 3, label: '3' },
            { value: 4, label: '4' },
          ]} />
          <SelectField label="Thalassemia [thal]" name="thal" value={formData.thal} onChange={handleSelectChange} options={[
            { value: 0, label: 'Unknown' },
            { value: 1, label: 'Normal' },
            { value: 2, label: 'Fixed Defect' },
            { value: 3, label: 'Reversible Defect' },
          ]} />
        </div>
      </div>

      {/* Hypertension Risk Factors */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
          <span>🩹</span> Hypertension Risk Factors
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <SelectField label="Smoker [currentSmoker]" name="currentSmoker" value={formData.currentSmoker} onChange={handleSelectChange} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} />
          <InputField label="Cigarettes/Day [cigsPerDay]" name="cigsPerDay" value={formData.cigsPerDay} onChange={handleChange} min="0" max="100" />
          <SelectField label="BP Meds [BPMeds]" name="BPMeds" value={formData.BPMeds} onChange={handleSelectChange} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} />
          <SelectField label="Diabetes Hx [diabetes]" name="diabetes" value={formData.diabetes} onChange={handleSelectChange} options={[{ value: 0, label: 'No' }, { value: 1, label: 'Yes' }]} />
          <InputField label="Total Chol [chol]" name="chol" value={formData.chol} onChange={handleChange} min="0" max="500" />
          <InputField label="Systolic BP [sysBP]" name="sysBP" value={formData.sysBP} onChange={handleChange} min="0" max="250" />
          <InputField label="Diastolic BP [diaBP]" name="diaBP" value={formData.diaBP} onChange={handleChange} min="0" max="150" />
          <InputField label="Heart Rate [heartRate]" name="heartRate" value={formData.heartRate} onChange={handleChange} min="30" max="200" />
          <InputField label="Glucose [glucose]" name="Glucose" value={formData.Glucose} onChange={handleChange} min="0" max="300" />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-lg transition-all duration-200 disabled:cursor-not-allowed shadow-md hover:shadow-lg text-base mt-6"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <span className="inline-block animate-spin">⏳</span>
            Analyzing...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <span>🔍</span>
            Predict Risk
          </span>
        )}
      </button>
    </form>
  );
}

function InputField({
  label,
  name,
  value,
  onChange,
  type = 'number',
  min,
  max,
  step = '0.1',
}: {
  label: string;
  name: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  min?: string | number;
  max?: string | number;
  step?: string;
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        step={step}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
      />
    </div>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string;
  name: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: number; label: string }[];
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wide">
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
