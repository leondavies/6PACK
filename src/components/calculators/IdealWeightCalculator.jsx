'use client';

import { useState, useEffect } from "react";
import ShareResults from "../ui/ShareResults";
import { track } from "../../utils/analytics";
import MedicalDisclaimer from "../MedicalDisclaimer";

// Interactive widget. Reads shared results from the URL in an effect rather than
// with useSearchParams, so the whole form is prerendered for search engines.
export default function IdealWeightCalculator() {
  const [height, setHeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [unit, setUnit] = useState("metric");
  const [results, setResults] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isSharedResult, setIsSharedResult] = useState(false);

  // Load shared results from URL parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const sharedHeight = searchParams.get('height');
    const sharedAge = searchParams.get('age');
    const sharedGender = searchParams.get('gender');
    const sharedUnit = searchParams.get('unit');
    const sharedAverage = searchParams.get('average');
    
    if (sharedHeight && sharedAge && sharedGender && sharedAverage) {
      setHeight(sharedHeight);
      setAge(sharedAge);
      setGender(sharedGender);
      setUnit(sharedUnit || 'metric');
      setIsSharedResult(true);
      
      calculateIdealWeight({
        height: sharedHeight,
        age: sharedAge,
        gender: sharedGender,
        unit: sharedUnit || 'metric',
      });
    }
  }, []);

  const validateInputs = (height, age) => {
    const heightNum = parseFloat(height);
    const ageNum = parseInt(age);

    if (!height || heightNum <= 0) {
      alert("Please enter a valid height");
      return false;
    }

    if (!age || ageNum < 18 || ageNum > 100) {
      alert("Please enter a valid age between 18 and 100");
      return false;
    }

    return true;
  };

  // Takes the inputs as an argument so shared links can calculate before the
  // matching state updates have been applied.
  const calculateIdealWeight = ({ height, age, gender, unit }) => {
    if (!validateInputs(height, age)) return false;

    let heightCm = parseFloat(height);
    const ageNum = parseInt(age);

    // Convert imperial to metric if needed
    if (unit === "imperial") {
      heightCm = heightCm * 2.54; // inches to cm
    }

    const heightM = heightCm / 100; // Convert to meters

    // Calculate using different formulas
    const formulas = {};

    // Robinson Formula (1983)
    if (gender === "male") {
      formulas.robinson = 52 + (1.9 * ((heightCm - 152.4) / 2.54));
    } else {
      formulas.robinson = 49 + (1.7 * ((heightCm - 152.4) / 2.54));
    }

    // Miller Formula (1983)
    if (gender === "male") {
      formulas.miller = 56.2 + (1.41 * ((heightCm - 152.4) / 2.54));
    } else {
      formulas.miller = 53.1 + (1.36 * ((heightCm - 152.4) / 2.54));
    }

    // Devine Formula (1974)
    if (gender === "male") {
      formulas.devine = 50 + (2.3 * ((heightCm - 152.4) / 2.54));
    } else {
      formulas.devine = 45.5 + (2.3 * ((heightCm - 152.4) / 2.54));
    }

    // Hamwi Formula (1964)
    if (gender === "male") {
      formulas.hamwi = 48 + (2.7 * ((heightCm - 152.4) / 2.54));
    } else {
      formulas.hamwi = 45.5 + (2.2 * ((heightCm - 152.4) / 2.54));
    }

    // BMI-based healthy weight range (BMI 18.5-24.9)
    const minHealthyWeight = 18.5 * (heightM * heightM);
    const maxHealthyWeight = 24.9 * (heightM * heightM);

    // Calculate average and range
    const formulaWeights = Object.values(formulas);
    const average = formulaWeights.reduce((sum, weight) => sum + weight, 0) / formulaWeights.length;
    const minFormula = Math.min(...formulaWeights);
    const maxFormula = Math.max(...formulaWeights);

    // Convert to display unit if needed
    const conversionFactor = unit === "imperial" ? 2.20462 : 1;
    const displayUnit = unit === "imperial" ? "lbs" : "kg";

    const calculatedResults = {
      average: Math.round(average * conversionFactor * 10) / 10,
      range: {
        min: Math.round(minFormula * conversionFactor * 10) / 10,
        max: Math.round(maxFormula * conversionFactor * 10) / 10
      },
      healthyRange: {
        min: Math.round(minHealthyWeight * conversionFactor * 10) / 10,
        max: Math.round(maxHealthyWeight * conversionFactor * 10) / 10
      },
      formulas: {
        robinson: Math.round(formulas.robinson * conversionFactor * 10) / 10,
        miller: Math.round(formulas.miller * conversionFactor * 10) / 10,
        devine: Math.round(formulas.devine * conversionFactor * 10) / 10,
        hamwi: Math.round(formulas.hamwi * conversionFactor * 10) / 10
      },
      unit: displayUnit
    };

    setResults(calculatedResults);
    generateRecommendations(calculatedResults, ageNum, gender);
    return true;
  };

  const generateRecommendations = (res, ageNum, genderType) => {
    const recs = [
      `Ideal weight varies based on body composition and muscle mass`,
      `These calculations provide a general guideline, not absolute targets`,
      `Focus on body composition rather than just scale weight`,
      `Consult healthcare providers for personalized advice`
    ];

    if (ageNum > 65) {
      recs.push("Older adults may benefit from slightly higher weight for bone health");
    }

    if (genderType === "female") {
      recs.push("Women's ideal weight may vary with menstrual cycle and hormones");
    }

    recs.push("Athletic individuals may weigh more due to muscle mass");
    recs.push("Consider body fat percentage alongside weight goals");
    recs.push("Aim for gradual weight changes (0.5-1kg per week)");

    setRecommendations(recs);
  };

  const getShareUrl = () => {
    if (!results) return '';
    
    const params = new URLSearchParams({
      height,
      age,
      gender,
      unit,
      average: results.average.toString()
    });
    
    return `${window.location.origin}/calculators/ideal-weight?${params.toString()}`;
  };

  const resetCalculator = () => {
    setHeight("");
    setAge("");
    setGender("male");
    setUnit("metric");
    setResults(null);
    setRecommendations([]);
    setIsSharedResult(false);
    
    window.history.replaceState({}, '', '/calculators/ideal-weight');
  };

  return (
      <div className="wrap py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Calculator Form */}
          <div className="self-start bg-gray-100 p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your Ideal Weight</h2>
            
            {/* Unit Toggle */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Measurement System
              </label>
              <div className="flex">
                <button
                  onClick={() => setUnit("metric")}
                  className={`border border-ink px-4 py-2.5 font-medium ${
                    unit === "metric"
                      ? "bg-ink text-white"
                      : "bg-white text-ink hover:bg-gray-200"
                  }`}
                >
                  Metric
                </button>
                <button
                  onClick={() => setUnit("imperial")}
                  className={`border border-ink px-4 py-2.5 font-medium ${
                    unit === "imperial"
                      ? "bg-ink text-white"
                      : "bg-white text-ink hover:bg-gray-200"
                  }`}
                >
                  Imperial
                </button>
              </div>
            </div>

            {/* Gender Selection */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Gender
              </label>
              <div className="flex">
                <button
                  onClick={() => setGender("male")}
                  className={`border border-ink px-4 py-2.5 font-medium ${
                    gender === "male"
                      ? "bg-ink text-white"
                      : "bg-white text-ink hover:bg-gray-200"
                  }`}
                >
                  Male
                </button>
                <button
                  onClick={() => setGender("female")}
                  className={`border border-ink px-4 py-2.5 font-medium ${
                    gender === "female"
                      ? "bg-ink text-white"
                      : "bg-white text-ink hover:bg-gray-200"
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            {/* Height Input */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Height ({unit === "metric" ? "cm" : "inches"})
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder={unit === "metric" ? "e.g., 175" : "e.g., 69"}
                step="0.1"
              />
            </div>

            {/* Age Input */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Age (years)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder="e.g., 30"
                min="18"
                max="100"
              />
            </div>

            {/* Calculate Button */}
            <button
              onClick={() => {
                if (calculateIdealWeight({ height, age, gender, unit })) track('calculator_complete', { calculator: 'ideal-weight' });
              }}
              className="btn w-full text-lg"
            >
              Calculate Ideal Weight
            </button>

            {results && (
              <button
                onClick={resetCalculator}
                className="btn-line mt-3 w-full"
              >
                Reset Calculator
              </button>
            )}
          </div>

          {/* Results */}
          <div className="space-y-6">
            {results && (
              <>
                <div className="border-t-2 border-ink pt-5">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Ideal Weight Range</h3>
                  
                  <div className="space-y-4">
                    <div className="bg-ink text-white p-4">
                      <div className="text-center">
                        <h4 className="font-semibold mb-2">Average Ideal Weight</h4>
                        <div className="display text-5xl">{results.average} {results.unit}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="border border-gray-300 p-4 text-center">
                        <h4 className="font-semibold text-ink text-sm mb-2">Formula Range</h4>
                        <div className="text-2xl font-extrabold text-ink">
                          {results.range.min} - {results.range.max}
                        </div>
                        <div className="text-xs text-gray-700">{results.unit}</div>
                      </div>
                      
                      <div className="border border-gray-300 p-4 text-center">
                        <h4 className="font-semibold text-ink text-sm mb-2">Healthy BMI Range</h4>
                        <div className="text-2xl font-extrabold text-ink">
                          {results.healthyRange.min} - {results.healthyRange.max}
                        </div>
                        <div className="text-xs text-gray-700">{results.unit}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Formula Breakdown */}
                <div className="border-t-2 border-ink pt-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Formula Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Robinson Formula</span>
                      <span className="font-semibold">{results.formulas.robinson} {results.unit}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Miller Formula</span>
                      <span className="font-semibold">{results.formulas.miller} {results.unit}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Devine Formula</span>
                      <span className="font-semibold">{results.formulas.devine} {results.unit}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Hamwi Formula</span>
                      <span className="font-semibold">{results.formulas.hamwi} {results.unit}</span>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="border-t-2 border-ink pt-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Important Considerations</h3>
                  <ul className="list-disc space-y-2 pl-5 text-gray-700">
                    {recommendations.map((rec, index) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>

                {/* Share Results */}
                <ShareResults
                  title="Ideal Weight Calculator Results"
                  description={`Ideal weight: ${results.average} ${results.unit} (Range: ${results.range.min}-${results.range.max} ${results.unit})`}
                  url={getShareUrl()}
                />
              </>
            )}

            {/* Information */}
            <div className="border-t-2 border-ink pt-5">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Understanding Ideal Weight</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Ideal weight calculations provide estimates based on height and gender, but individual factors vary significantly.
                </p>
                <div className="">
                  <h4 className="font-semibold mb-2">Formulas Used:</h4>
                  <ul className="text-sm space-y-1">
                    <li><strong>Robinson (1983):</strong> Most commonly used</li>
                    <li><strong>Miller (1983):</strong> Similar to Robinson</li>
                    <li><strong>Devine (1974):</strong> Originally for drug dosing</li>
                    <li><strong>Hamwi (1964):</strong> Quick estimation method</li>
                  </ul>
                </div>
                <div className="">
                  <h4 className="font-semibold mb-2">Important Factors:</h4>
                  <ul className="text-sm space-y-1">
                    <li>Body composition (muscle vs fat)</li>
                    <li>Bone density and frame size</li>
                    <li>Athletic training level</li>
                    <li>Age and metabolic health</li>
                    <li>Individual genetics</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="lg:col-span-2">
            <MedicalDisclaimer calculatorType="Ideal Weight calculator" />
          </div>
        </div>
      </div>
  );
}
