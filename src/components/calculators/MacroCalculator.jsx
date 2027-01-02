'use client';

import { useState, useEffect } from "react";
import ShareResults from "../ui/ShareResults";
import { track } from "../../utils/analytics";
import MedicalDisclaimer from "../MedicalDisclaimer";
import UnderweightNotice from "./UnderweightNotice";
import { isUnderweight } from "../../utils/bodyWeight";

// Interactive widget. Reads shared results from the URL in an effect rather than
// with useSearchParams, so the whole form is prerendered for search engines.
// `prefill` optionally overrides initial inputs; landing pages use it.
export default function MacroCalculator({ prefill = {} }) {
  const [age, setAge] = useState(prefill.age ?? "");
  const [height, setHeight] = useState(prefill.height ?? "");
  const [weight, setWeight] = useState(prefill.weight ?? "");
  const [gender, setGender] = useState(prefill.gender ?? "male");
  const [activityLevel, setActivityLevel] = useState(prefill.activityLevel ?? "moderateIntermediate");
  const [goal, setGoal] = useState(prefill.goal ?? "maintain");
  const [unit, setUnit] = useState(prefill.unit ?? "metric");
  const [calories, setCalories] = useState(null);
  const [protein, setProtein] = useState(null);
  const [carbs, setCarbs] = useState(null);
  const [fat, setFat] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [underweight, setUnderweight] = useState(false);
  const [isSharedResult, setIsSharedResult] = useState(false);

  // Load shared results from URL parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const sharedAge = searchParams.get('age');
    const sharedHeight = searchParams.get('height');
    const sharedWeight = searchParams.get('weight');
    const sharedGender = searchParams.get('gender');
    const sharedActivity = searchParams.get('activity');
    const sharedGoal = searchParams.get('goal');
    const sharedUnit = searchParams.get('unit');
    const sharedCalories = searchParams.get('calories');

    if (sharedAge && sharedHeight && sharedWeight && sharedGender && sharedCalories) {
      setAge(sharedAge);
      setHeight(sharedHeight);
      setWeight(sharedWeight);
      setGender(sharedGender);
      setActivityLevel(sharedActivity || 'moderateIntermediate');
      setGoal(sharedGoal || 'maintain');
      setUnit(sharedUnit || 'metric');
      setIsSharedResult(true);

      if (sharedGoal === 'lose' && isUnderweight(sharedHeight, sharedWeight, sharedUnit)) {
        setUnderweight(true);
      } else if (sharedCalories) {
        const cal = parseInt(sharedCalories);
        setCalories(cal);
        calculateMacrosFromCalories(cal, sharedGoal || 'maintain');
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

  const goals = {
    lose: { label: "Weight Loss", modifier: 0.8 },
    maintain: { label: "Maintain Weight", modifier: 1.0 },
    gain: { label: "Weight Gain", modifier: 1.2 }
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

  const calculateMacros = () => {
    if (!validateInputs()) return;

    // No weight-loss targets for anyone already below a healthy weight
    const blocked = goal === "lose" && isUnderweight(height, weight, unit);
    setUnderweight(blocked);
    if (blocked) {
      setCalories(null);
      return;
    }
    track('calculator_complete', { calculator: 'macro' });

    const ageNum = parseInt(age);
    let heightCm = parseFloat(height);
    let weightKg = parseFloat(weight);

    // Convert imperial to metric if needed
    if (unit === "imperial") {
      heightCm = heightCm * 2.54;
      weightKg = weightKg * 0.453592;
    }

    // Calculate BMR using Mifflin-St Jeor
    let bmr;
    if (gender === "male") {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) + 5;
    } else {
      bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * ageNum) - 161;
    }

    // Calculate TDEE
    const tdee = bmr * activityLevels[activityLevel].multiplier;

    // Adjust for goal
    const targetCalories = Math.round(tdee * goals[goal].modifier);

    setCalories(targetCalories);
    calculateMacrosFromCalories(targetCalories, goal);
  };

  const calculateMacrosFromCalories = (targetCalories, goalType) => {
    let proteinRatio, carbRatio, fatRatio;

    // Macro ratios based on goal
    switch (goalType) {
      case "lose":
        proteinRatio = 0.35; // Higher protein for muscle preservation
        fatRatio = 0.25;
        carbRatio = 0.40;
        break;
      case "gain":
        proteinRatio = 0.25; // Balanced for muscle building
        fatRatio = 0.25;
        carbRatio = 0.50;
        break;
      default: // maintain
        proteinRatio = 0.30;
        fatRatio = 0.25;
        carbRatio = 0.45;
    }

    // Calculate grams (4 cal/g protein, 4 cal/g carbs, 9 cal/g fat)
    const proteinGrams = Math.round((targetCalories * proteinRatio) / 4);
    const carbGrams = Math.round((targetCalories * carbRatio) / 4);
    const fatGrams = Math.round((targetCalories * fatRatio) / 9);

    setProtein(proteinGrams);
    setCarbs(carbGrams);
    setFat(fatGrams);

    generateRecommendations(targetCalories, proteinGrams, carbGrams, fatGrams, goalType);
  };

  const generateRecommendations = (cal, prot, carb, f, goalType) => {
    const recs = [
      `Track your macros using a food diary or app`,
      `Spread protein intake across 3-4 meals (${Math.round(prot/3)}-${Math.round(prot/4)}g per meal)`,
      `Time carbs around workouts for optimal performance`,
      `Include healthy fats from nuts, avocado, and olive oil`
    ];

    if (goalType === "lose") {
      recs.push("Prioritize protein to preserve muscle during weight loss");
      recs.push("Consider intermittent fasting if it fits your lifestyle");
      recs.push("Fill up on high-volume, low-calorie vegetables");
    } else if (goalType === "gain") {
      recs.push("Eat in a surplus but avoid excessive dirty bulking");
      recs.push("Focus on nutrient-dense carbs like oats and rice");
      recs.push("Consider post-workout protein shakes for convenience");
    } else {
      recs.push("Focus on whole foods for 80% of your intake");
      recs.push("Allow flexibility for social eating and treats");
    }

    recs.push("Adjust macros based on training intensity and recovery");
    recs.push("Stay hydrated - aim for 35ml per kg bodyweight daily");

    setRecommendations(recs);
  };

  const getShareUrl = () => {
    if (!calories) return '';

    const params = new URLSearchParams({
      age,
      height,
      weight,
      gender,
      activity: activityLevel,
      goal,
      unit,
      calories: calories.toString()
    });

    return `${window.location.origin}/calculators/macro?${params.toString()}`;
  };

  const resetCalculator = () => {
    setAge("");
    setHeight("");
    setWeight("");
    setGender("male");
    setActivityLevel("moderateIntermediate");
    setGoal("maintain");
    setUnit("metric");
    setCalories(null);
    setProtein(null);
    setCarbs(null);
    setFat(null);
    setRecommendations([]);
    setUnderweight(false);
    setIsSharedResult(false);

    window.history.replaceState({}, '', '/calculators/macro');
  };

  return (
    <div className="wrap py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Calculator Form */}
        <div className="self-start bg-gray-100 p-5 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your Macros</h2>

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

          {/* Goal Selection */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Fitness Goal
            </label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
            >
              {Object.entries(goals).map(([key, g]) => (
                <option key={key} value={key}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block mb-1.5 font-medium">
                Age (years)
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder="25"
                min="18"
                max="100"
              />
            </div>

            <div>
              <label className="block mb-1.5 font-medium">
                Gender
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block mb-1.5 font-medium">
                Height ({unit === "metric" ? "cm" : "inches"})
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder={unit === "metric" ? "175" : "69"}
                step="0.1"
              />
            </div>

            <div>
              <label className="block mb-1.5 font-medium">
                Weight ({unit === "metric" ? "kg" : "lbs"})
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder={unit === "metric" ? "70" : "154"}
                step="0.1"
              />
            </div>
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
            onClick={calculateMacros}
            className="btn w-full text-lg"
          >
            Calculate Macros
          </button>

          {calories && (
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
          {underweight && <UnderweightNotice />}
          {calories && protein && carbs && fat && (
            <>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Daily Targets</h3>

                <div className="space-y-4">
                  <div className="bg-ink text-white p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Daily Calories</h4>
                        <p className="text-sm">Goal: {goals[goal].label.toLowerCase()}</p>
                      </div>
                      <div className="display text-5xl">{calories}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="border border-gray-300 p-4 text-center">
                      <div className="text-3xl font-extrabold text-ink">{protein}g</div>
                      <div className="text-sm text-gray-700">Protein</div>
                      <div className="text-xs text-gray-700">{Math.round((protein * 4 / calories) * 100)}%</div>
                    </div>

                    <div className="border border-gray-300 p-4 text-center">
                      <div className="text-3xl font-extrabold text-ink">{carbs}g</div>
                      <div className="text-sm text-gray-700">Carbs</div>
                      <div className="text-xs text-gray-700">{Math.round((carbs * 4 / calories) * 100)}%</div>
                    </div>

                    <div className="border border-gray-300 p-4 text-center">
                      <div className="text-3xl font-extrabold text-ink">{fat}g</div>
                      <div className="text-sm text-gray-700">Fat</div>
                      <div className="text-xs text-gray-700">{Math.round((fat * 9 / calories) * 100)}%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nutrition Tips</h3>
                <ul className="list-disc space-y-2 pl-5 text-gray-700">
                  {recommendations.map((rec, index) => (
                    <li key={index}>{rec}</li>
                  ))}
                </ul>
              </div>

              {/* Share Results */}
              <ShareResults
                title="Macro Calculator Results"
                description={`Daily targets: ${calories} calories, ${protein}g protein, ${carbs}g carbs, ${fat}g fat`}
                url={getShareUrl()}
              />
            </>
          )}

          {/* Information */}
          <div className="border-t-2 border-ink pt-5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Understanding Macros</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                <strong>Macronutrients</strong> are the three main nutrients your body needs in large amounts: protein, carbohydrates, and fats.
              </p>
              <div className="">
                <h4 className="font-semibold mb-2">Macro Functions:</h4>
                <ul className="text-sm space-y-2">
                  <li><strong>Protein (4 cal/g):</strong> Muscle building, repair, and satiety</li>
                  <li><strong>Carbohydrates (4 cal/g):</strong> Primary energy source for workouts</li>
                  <li><strong>Fats (9 cal/g):</strong> Hormone production and nutrient absorption</li>
                </ul>
              </div>
              <div className="">
                <h4 className="font-semibold mb-2">Goal-Specific Ratios:</h4>
                <ul className="text-sm space-y-1">
                  <li><strong>Weight Loss:</strong> Higher protein (35%), moderate carbs (40%), moderate fat (25%)</li>
                  <li><strong>Maintenance:</strong> Balanced approach (30/45/25)</li>
                  <li><strong>Weight Gain:</strong> Higher carbs for energy (25/50/25)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="lg:col-span-2">
          <MedicalDisclaimer calculatorType="Macro calculator" />
        </div>
      </div>
    </div>
  );
}
