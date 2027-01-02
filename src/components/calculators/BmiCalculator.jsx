'use client';

import { useState, useEffect } from "react";
import ShareResults from "../ui/ShareResults";
import { track } from "../../utils/analytics";
import MedicalDisclaimer from "../MedicalDisclaimer";

// Interactive widget. Reads shared results from the URL in an effect rather than
// with useSearchParams, so the whole form is prerendered for search engines.
export default function BmiCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [unit, setUnit] = useState("metric"); // metric or imperial
  const [bmi, setBMI] = useState(null);
  const [category, setCategory] = useState("");
  const [healthRisk, setHealthRisk] = useState("");
  const [recommendations, setRecommendations] = useState([]);
  const [isSharedResult, setIsSharedResult] = useState(false);

  // Load shared results from URL parameters on component mount
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const sharedHeight = searchParams.get('height');
    const sharedWeight = searchParams.get('weight');
    const sharedUnit = searchParams.get('unit');
    const sharedBmi = searchParams.get('bmi');
    const sharedCategory = searchParams.get('category');
    const sharedHealthRisk = searchParams.get('healthRisk');
    
    if (sharedHeight && sharedWeight && sharedUnit && sharedBmi) {
      setHeight(sharedHeight);
      setWeight(sharedWeight);
      setUnit(sharedUnit);
      setIsSharedResult(true);
      
      // If we have complete calculated data, set it directly
      if (sharedCategory && sharedHealthRisk) {
        setBMI(parseFloat(sharedBmi));
        setCategory(decodeURIComponent(sharedCategory));
        setHealthRisk(decodeURIComponent(sharedHealthRisk));
        
        // Set recommendations based on category
        const bmiValue = parseFloat(sharedBmi);
        if (bmiValue < 18.5) {
          setRecommendations([
            "Consult with a healthcare provider about healthy weight gain",
            "Focus on nutrient-dense, calorie-rich foods",
            "Consider strength training to build muscle mass",
            "Monitor for any underlying health conditions"
          ]);
        } else if (bmiValue < 25) {
          setRecommendations([
            "Maintain current healthy lifestyle habits",
            "Continue regular physical activity",
            "Focus on balanced nutrition",
            "Regular health check-ups for prevention"
          ]);
        } else if (bmiValue < 30) {
          setRecommendations([
            "Aim to lose 5-10% of body weight gradually",
            "Increase physical activity to 150+ minutes per week",
            "Focus on portion control and nutrient-dense foods",
            "Consider consulting a nutritionist or trainer"
          ]);
        } else {
          setRecommendations([
            "Consult healthcare provider for comprehensive weight management plan",
            "Set realistic, gradual weight loss goals (1-2 lbs per week)",
            "Combine cardiovascular exercise with strength training",
            "Consider professional guidance from nutritionist or dietitian"
          ]);
        }
      } else {
        // Otherwise calculate them normally
        setTimeout(() => calculateBMI(), 100);
      }
    }
  }, []);

  const calculateBMI = () => {
    if (!height || !weight) return;

    let heightInMeters, weightInKg;

    if (unit === "metric") {
      heightInMeters = parseFloat(height) / 100; // convert cm to meters
      weightInKg = parseFloat(weight);
    } else {
      // Convert feet/inches to meters and pounds to kg
      const feet = Math.floor(parseFloat(height));
      const inches = (parseFloat(height) - feet) * 12;
      heightInMeters = (feet * 12 + inches) * 0.0254;
      weightInKg = parseFloat(weight) * 0.453592;
    }

    const bmiValue = weightInKg / (heightInMeters * heightInMeters);
    setBMI(bmiValue.toFixed(1));

    // Determine category and health risk
    if (bmiValue < 18.5) {
      setCategory("Underweight");
      setHealthRisk("May indicate malnutrition or other health issues");
      setRecommendations([
        "Consult with a healthcare provider about healthy weight gain",
        "Focus on nutrient-dense, calorie-rich foods",
        "Consider strength training to build muscle mass",
        "Monitor for any underlying health conditions"
      ]);
    } else if (bmiValue < 25) {
      setCategory("Normal weight");
      setHealthRisk("Low risk of weight-related health problems");
      setRecommendations([
        "Maintain current healthy lifestyle habits",
        "Continue regular physical activity",
        "Focus on balanced nutrition",
        "Regular health check-ups for prevention"
      ]);
    } else if (bmiValue < 30) {
      setCategory("Overweight");
      setHealthRisk("Increased risk of heart disease and diabetes");
      setRecommendations([
        "Aim to lose 5-10% of body weight gradually",
        "Increase physical activity to 150+ minutes per week",
        "Focus on portion control and nutrient-dense foods",
        "Consider consulting a nutritionist or trainer"
      ]);
    } else {
      setCategory("Obese");
      setHealthRisk("High risk of serious health complications");
      setRecommendations([
        "Consult healthcare provider for comprehensive weight management plan",
        "Set realistic, gradual weight loss goals (1-2 lbs per week)",
        "Combine cardiovascular exercise with strength training",
        "Consider professional guidance from nutritionist or dietitian"
      ]);
    }
  };

  const clearForm = () => {
    setHeight("");
    setWeight("");
    setBMI(null);
    setCategory("");
    setHealthRisk("");
    setRecommendations([]);
    setIsSharedResult(false);
  };

  const getCategoryColor = () => {
    if (category === "Underweight") return "bg-gray-200";
    if (category === "Normal weight") return "bg-ink text-white";
    if (category === "Overweight") return "bg-gray-200";
    if (category === "Obese") return "bg-gray-200";
    return "text-gray-600 bg-gray-100";
  };

  return (
      <div className="wrap py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          {/* Calculator Form */}
          <div className="self-start bg-gray-100 p-5 sm:p-8">
            <h2 className="text-2xl font-bold mb-6">Calculate Your BMI</h2>
            
            {/* Unit Selection */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Units
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="metric"
                    checked={unit === "metric"}
                    onChange={(e) => setUnit(e.target.value)}
                    className="mr-2"
                  />
                  Metric (kg, cm)
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="imperial"
                    checked={unit === "imperial"}
                    onChange={(e) => setUnit(e.target.value)}
                    className="mr-2"
                  />
                  Imperial (lbs, ft)
                </label>
              </div>
            </div>

            {/* Height Input */}
            <div className="mb-4">
              <label className="block mb-1.5 font-medium">
                Height {unit === "metric" ? "(cm)" : "(feet.inches)"}
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={unit === "metric" ? "170" : "5.8"}
                step={unit === "metric" ? "1" : "0.1"}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              />
            </div>

            {/* Weight Input */}
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Weight {unit === "metric" ? "(kg)" : "(lbs)"}
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unit === "metric" ? "70" : "154"}
                step="0.1"
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              />
            </div>

            {/* Calculate Button */}
            <div className="flex space-x-4">
              <button
                onClick={() => {
                  if (height && weight) track('calculator_complete', { calculator: 'bmi' });
                  calculateBMI();
                }}
                className="btn flex-1 text-lg"
              >
                Calculate BMI
              </button>
              <button
                onClick={clearForm}
                className="btn-line"
              >
                Clear
              </button>
            </div>
          </div>

          {/* Results */}
          {bmi && (
            <div className="border-t-2 border-ink pt-5">
              <h2 className="text-2xl font-bold mb-6">Your Results</h2>
              
              <div className="text-center mb-6">
                <div className="display text-5xl mb-2">{bmi}</div>
                <div className={`inline-block px-3 py-1 font-medium ${getCategoryColor()}`}>
                  {category}
                </div>
              </div>

              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <span className="font-medium">Health Risk Assessment</span>
                </div>
                <p className="text-gray-600">{healthRisk}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-center mb-2">
                  <span className="font-medium">Recommendations</span>
                </div>
                <ul className="list-disc space-y-2 pl-5 text-gray-700">
                  {recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>

              <ShareResults
                title="BMI Calculator Results"
                results={`BMI: ${bmi} (${category})`}
                resultData={{
                  height,
                  weight,
                  unit,
                  bmi,
                  category: encodeURIComponent(category),
                  healthRisk: encodeURIComponent(healthRisk)
                }}
              />
            </div>
          )}
        </div>

        {/* BMI Chart */}
        <div className="mt-12 border-t-2 border-ink pt-5">
          <h3 className="text-xl font-bold mb-6">BMI Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 border border-gray-300">
              <div className="text-ink font-bold">Under 18.5</div>
              <div className="text-sm text-gray-600">Underweight</div>
            </div>
            <div className="text-center p-4 border border-gray-300">
              <div className="text-ink font-bold">18.5 - 24.9</div>
              <div className="text-sm text-gray-600">Normal weight</div>
            </div>
            <div className="text-center p-4 border border-gray-300">
              <div className="text-ink font-bold">25.0 - 29.9</div>
              <div className="text-sm text-gray-600">Overweight</div>
            </div>
            <div className="text-center p-4 border border-gray-300">
              <div className="text-ink font-bold">30.0+</div>
              <div className="text-sm text-gray-600">Obese</div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 border-t border-gray-300 pt-4">
          <div className="flex items-start">
            <div>
              <h4 className="font-semibold mb-2">Important Note</h4>
              <p className="text-gray-700 text-sm">
                BMI is a screening tool and doesn't directly measure body fat. It may not be accurate for athletes
                with high muscle mass, pregnant women, or elderly individuals. Consult a healthcare provider for
                personalized health assessment.
              </p>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="lg:col-span-2">
          <MedicalDisclaimer calculatorType="BMI calculator" />
        </div>
      </div>
  );
}
