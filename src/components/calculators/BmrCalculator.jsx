'use client';

import { useState, useEffect } from "react";
import ShareResults from "../ui/ShareResults";
import { track } from "../../utils/analytics";
import MedicalDisclaimer from "../MedicalDisclaimer";
import { isUnderweight } from "../../utils/bodyWeight";

// Interactive widget. Reads shared results from the URL in an effect rather than
// with useSearchParams, so the whole form is prerendered for search engines.
// `prefill` optionally overrides initial inputs; landing pages use it.
export default function BmrCalculator({ prefill = {} }) {
  const [age, setAge] = useState(prefill.age ?? "");
  const [height, setHeight] = useState(prefill.height ?? "");
  const [weight, setWeight] = useState(prefill.weight ?? "");
  const [gender, setGender] = useState(prefill.gender ?? "male");
  const [activityLevel, setActivityLevel] = useState(prefill.activityLevel ?? "moderateIntermediate");
  const [unit, setUnit] = useState(prefill.unit ?? "metric"); // metric or imperial
  const [bmr, setBMR] = useState(null);
  const [tdee, setTDEE] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isSharedResult, setIsSharedResult] = useState(false);

  // Load shared results from URL parameters on component mount
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const sharedAge = searchParams.get('age');
    const sharedHeight = searchParams.get('height');
    const sharedWeight = searchParams.get('weight');
    const sharedGender = searchParams.get('gender');
    const sharedActivity = searchParams.get('activity');
    const sharedUnit = searchParams.get('unit');
    const sharedBMR = searchParams.get('bmr');
    const sharedTDEE = searchParams.get('tdee');

    if (sharedAge && sharedHeight && sharedWeight && sharedGender && sharedBMR) {
      setAge(sharedAge);
      setHeight(sharedHeight);
      setWeight(sharedWeight);
      setGender(sharedGender);
      setActivityLevel(sharedActivity || 'moderateIntermediate');
      setUnit(sharedUnit || 'metric');
      setIsSharedResult(true);

      if (sharedBMR && sharedTDEE) {
        setBMR(parseInt(sharedBMR));
        setTDEE(parseInt(sharedTDEE));
        generateRecommendations(parseInt(sharedTDEE), sharedGender, isUnderweight(sharedHeight, sharedWeight, sharedUnit));
      }
    }
  }, []);

  const activityLevels = {
    sedentary: { label: "Sedentary (desk job, no exercise)", multiplier: 1.2 },
    lightBeginner: { label: "Light activity - Beginner (walking, light yoga 1-2 days/week)", multiplier: 1.3 },
    lightIntermediate: { label: "Light activity - Intermediate (consistent light exercise 2-3 days/week)", multiplier: 1.4 },
    moderateBeginner: { label: "Moderate activity - Beginner (gym 2-3 days/week, learning form)", multiplier: 1.5 },
    moderateIntermediate: { label: "Moderate activity - Intermediate (structured training 3-4 days/week)", multiplier: 1.6 },
    moderateAdvanced: { label: "Moderate activity - Advanced (consistent training 4-5 days/week)", multiplier: 1.65 },
    activeBeginner: { label: "Very active - Beginner (daily exercise, building stamina)", multiplier: 1.7 },
    activeIntermediate: { label: "Very active - Intermediate (intense training 5-6 days/week)", multiplier: 1.75 },
    activeAdvanced: { label: "Very active - Advanced (high-intensity training 6-7 days/week)", multiplier: 1.8 },
    extreme: { label: "Extremely active (athlete/physical job + daily intense training)", multiplier: 1.9 }
  };

  const validateInputs = () => {
    const ageNum = parseInt(age);
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (!age || ageNum < 18 || ageNum > 100) {
      alert("Please enter a valid age between 18 and 100");
      return false;
    }

    if (!height || heightNum <= 0) {
      alert("Please enter a valid height");
      return false;
    }

    if (!weight || weightNum <= 0) {
      alert("Please enter a valid weight");
      return false;
    }

    return true;
  };

  const calculateBMR = () => {
    if (!validateInputs()) return;
    track('calculator_complete', { calculator: 'bmr' });

    const ageNum = parseInt(age);
    let heightCm = parseFloat(height);
    let weightKg = parseFloat(weight);

    // Convert imperial to metric if needed
    if (unit === "imperial") {
      heightCm = heightCm * 2.54; // inches to cm
      weightKg = weightKg * 0.453592; // pounds to kg
    }

    // Mifflin-St Jeor Equation (most accurate)
    let bmrCalc;
    if (gender === "male") {
      bmrCalc = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) + 5;
    } else {
      bmrCalc = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) - 161;
    }

    const bmrRounded = Math.round(bmrCalc);
    const tdeeCalc = Math.round(bmrCalc * activityLevels[activityLevel].multiplier);

    setBMR(bmrRounded);
    setTDEE(tdeeCalc);
    generateRecommendations(tdeeCalc, gender, isUnderweight(height, weight, unit));
  };

  const generateRecommendations = (tdeeValue, genderValue, underweight) => {
    const recs = [
      `Your BMR represents calories burned at complete rest`,
      `Your TDEE (${tdeeValue} calories) includes your activity level`,
      underweight
        ? `Your weight is already below the healthy range for your height, so do not aim to lose weight. Talk to your GP if you are unsure`
        : `For weight loss: aim for ${Math.round(tdeeValue * 0.8)}-${Math.round(tdeeValue * 0.9)} calories daily`,
      `For weight gain: aim for ${Math.round(tdeeValue * 1.1)}-${Math.round(tdeeValue * 1.2)} calories daily`,
      `For maintenance: stick close to your TDEE of ${tdeeValue} calories`
    ];

    if (genderValue === "female") {
      recs.push("Women's calorie needs may fluctuate with menstrual cycle");
    }

    recs.push("Recalculate every 10-15 pounds of weight change");
    setRecommendations(recs);
  };

  const getShareUrl = () => {
    if (!bmr || !tdee) return '';

    const params = new URLSearchParams({
      age,
      height,
      weight,
      gender,
      activity: activityLevel,
      unit,
      bmr: bmr.toString(),
      tdee: tdee.toString()
    });

    return `${window.location.origin}/calculators/bmr?${params.toString()}`;
  };

  const resetCalculator = () => {
    setAge("");
    setHeight("");
    setWeight("");
    setGender("male");
    setActivityLevel("moderateIntermediate");
    setUnit("metric");
    setBMR(null);
    setTDEE(null);
    setRecommendations([]);
    setIsSharedResult(false);

    // Clear URL parameters
    window.history.replaceState({}, '', '/calculators/bmr');
  };

  return (
    <div className="wrap py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Calculator Form */}
        <div className="self-start bg-gray-100 p-5 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your BMR</h2>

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
              placeholder="Enter your age"
              min="18"
              max="100"
            />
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

          {/* Weight Input */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Weight ({unit === "metric" ? "kg" : "lbs"})
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              placeholder={unit === "metric" ? "e.g., 70" : "e.g., 154"}
              step="0.1"
            />
          </div>

          {/* Activity Level */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Activity Level
            </label>
            <select
              value={activityLevel}
              onChange={(e) => setActivityLevel(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
            >
              {Object.entries(activityLevels).map(([key, level]) => (
                <option key={key} value={key}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          {/* Calculate Button */}
          <button
            onClick={calculateBMR}
            className="btn w-full text-lg"
          >
            Calculate BMR & TDEE
          </button>

          {bmr && (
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
          {bmr && tdee && (
            <>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Results</h3>

                <div className="space-y-4">
                  <div className="border border-gray-300 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">BMR (Basal Metabolic Rate)</h4>
                        <p className="text-sm text-gray-600">Calories burned at rest</p>
                      </div>
                      <div className="text-2xl font-bold text-gray-900">{bmr}</div>
                    </div>
                  </div>

                  <div className="bg-ink text-white p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">TDEE (Total Daily Energy Expenditure)</h4>
                        <p className="text-sm">Including activity level</p>
                      </div>
                      <div className="display text-5xl">{tdee}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What to do with this</h3>
                <ul className="list-disc space-y-2 pl-5 text-gray-700">
                  {recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>

              {/* Share Results */}
              <ShareResults
                title="BMR Calculator Results"
                description={`BMR: ${bmr} calories, TDEE: ${tdee} calories`}
                url={getShareUrl()}
              />
            </>
          )}

          {/* Information */}
          <div className="border-t-2 border-ink pt-5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Understanding BMR</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                <strong>BMR (Basal Metabolic Rate)</strong> is the number of calories your body burns at complete rest to maintain basic physiological functions.
              </p>
              <p>
                <strong>TDEE (Total Daily Energy Expenditure)</strong> includes your BMR plus calories burned through activity and exercise.
              </p>
              <div className="">
                <h4 className="font-semibold mb-2">Activity Level Guide:</h4>
                <div className="text-sm space-y-2">
                  <div>
                    <strong>Sedentary:</strong> Desk job, minimal movement
                  </div>
                  <div>
                    <strong>Light Activity:</strong>
                    <ul className="ml-4 mt-1 space-y-0.5">
                      <li>• Beginner: Walking, light yoga 1-2x/week</li>
                      <li>• Intermediate: Consistent light exercise 2-3x/week</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Moderate Activity:</strong>
                    <ul className="ml-4 mt-1 space-y-0.5">
                      <li>• Beginner: Gym 2-3x/week, learning proper form</li>
                      <li>• Intermediate: Structured training 3-4x/week</li>
                      <li>• Advanced: Consistent training 4-5x/week</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Very Active:</strong>
                    <ul className="ml-4 mt-1 space-y-0.5">
                      <li>• Beginner: Daily exercise, building stamina</li>
                      <li>• Intermediate: Intense training 5-6x/week</li>
                      <li>• Advanced: High-intensity training 6-7x/week</li>
                    </ul>
                  </div>
                  <div>
                    <strong>Extremely Active:</strong> Professional athlete or physical job + daily intense training
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="lg:col-span-2">
          <MedicalDisclaimer calculatorType="BMR calculator" />
        </div>
      </div>
    </div>
  );
}
