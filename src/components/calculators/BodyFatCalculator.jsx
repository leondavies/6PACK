'use client';

import { useState, useEffect } from "react";
import ShareResults from "../ui/ShareResults";
import { track } from "../../utils/analytics";
import MedicalDisclaimer from "../MedicalDisclaimer";

// Interactive widget. Reads shared results from the URL in an effect rather than
// with useSearchParams, so the whole form is prerendered for search engines.
// `prefill` optionally overrides initial inputs; landing pages use it.
export default function BodyFatCalculator({ prefill = {} }) {
  const [height, setHeight] = useState(prefill.height ?? "");
  const [neck, setNeck] = useState(prefill.neck ?? "");
  const [waist, setWaist] = useState(prefill.waist ?? "");
  const [hip, setHip] = useState(prefill.hip ?? "");
  const [gender, setGender] = useState(prefill.gender ?? "male");
  const [fitnessLevel, setFitnessLevel] = useState(prefill.fitnessLevel ?? "intermediate");
  const [unit, setUnit] = useState(prefill.unit ?? "metric"); // metric or imperial
  const [bodyFat, setBodyFat] = useState(null);
  const [category, setCategory] = useState("");
  const [leanMass, setLeanMass] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [isSharedResult, setIsSharedResult] = useState(false);

  const fitnessLevels = {
    beginner: {
      label: "Beginner (New to fitness)",
      description: "Just starting fitness journey or returning after long break"
    },
    intermediate: {
      label: "Intermediate (Regular exerciser)",
      description: "Consistent training 3-6 months with basic fitness knowledge"
    },
    advanced: {
      label: "Advanced (Experienced athlete)",
      description: "1+ years consistent training with strong fitness foundation"
    }
  };

  // Load shared results from URL parameters on component mount
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const sharedHeight = searchParams.get('height');
    const sharedNeck = searchParams.get('neck');
    const sharedWaist = searchParams.get('waist');
    const sharedHip = searchParams.get('hip');
    const sharedGender = searchParams.get('gender');
    const sharedFitnessLevel = searchParams.get('fitnessLevel');
    const sharedUnit = searchParams.get('unit');
    const sharedBodyFat = searchParams.get('bodyFat');
    const sharedCategory = searchParams.get('category');

    if (sharedHeight && sharedNeck && sharedWaist && sharedGender && sharedBodyFat) {
      setHeight(sharedHeight);
      setNeck(sharedNeck);
      setWaist(sharedWaist);
      if (sharedHip) setHip(sharedHip);
      setGender(sharedGender);
      setFitnessLevel(sharedFitnessLevel || 'intermediate');
      setUnit(sharedUnit || 'metric');
      setIsSharedResult(true);

      if (sharedBodyFat && sharedCategory) {
        setBodyFat(parseFloat(sharedBodyFat));
        setCategory(decodeURIComponent(sharedCategory));
        generateRecommendations(parseFloat(sharedBodyFat), sharedGender, sharedFitnessLevel || 'intermediate');
      }
    }
  }, []);

  const validateInputs = () => {
    const heightNum = parseFloat(height);
    const neckNum = parseFloat(neck);
    const waistNum = parseFloat(waist);
    const hipNum = gender === "female" ? parseFloat(hip) : 0;

    if (!height || heightNum <= 0) {
      alert("Please enter a valid height");
      return false;
    }

    if (!neck || neckNum <= 0) {
      alert("Please enter a valid neck circumference");
      return false;
    }

    if (!waist || waistNum <= 0) {
      alert("Please enter a valid waist circumference");
      return false;
    }

    if (gender === "female" && (!hip || hipNum <= 0)) {
      alert("Please enter a valid hip circumference");
      return false;
    }

    return true;
  };

  const calculateBodyFat = () => {
    if (!validateInputs()) return;
    track('calculator_complete', { calculator: 'body-fat' });

    let heightCm = parseFloat(height);
    let neckCm = parseFloat(neck);
    let waistCm = parseFloat(waist);
    let hipCm = gender === "female" ? parseFloat(hip) : 0;

    // Convert imperial to metric if needed
    if (unit === "imperial") {
      heightCm = heightCm * 2.54; // inches to cm
      neckCm = neckCm * 2.54;
      waistCm = waistCm * 2.54;
      if (gender === "female") hipCm = hipCm * 2.54;
    }

    let bodyFatPercentage;

    // Navy Method calculation
    if (gender === "male") {
      bodyFatPercentage = 495 / (1.0324 - 0.19077 * Math.log10(waistCm - neckCm) + 0.15456 * Math.log10(heightCm)) - 450;
    } else {
      bodyFatPercentage = 495 / (1.29579 - 0.35004 * Math.log10(waistCm + hipCm - neckCm) + 0.22100 * Math.log10(heightCm)) - 450;
    }

    const bodyFatRounded = Math.round(bodyFatPercentage * 10) / 10;
    setBodyFat(bodyFatRounded);

    const categoryResult = getBodyFatCategory(bodyFatRounded, gender);
    setCategory(categoryResult);

    generateRecommendations(bodyFatRounded, gender, fitnessLevel);
  };

  const getBodyFatCategory = (bodyFatPercentage, genderType) => {
    if (genderType === "male") {
      if (bodyFatPercentage < 6) return "Essential Fat (Potentially Dangerous)";
      if (bodyFatPercentage < 14) return "Athletic";
      if (bodyFatPercentage < 18) return "Fitness";
      if (bodyFatPercentage < 25) return "Average";
      return "Above Average";
    } else {
      if (bodyFatPercentage < 21) return "Athletic";
      if (bodyFatPercentage < 25) return "Fitness";
      if (bodyFatPercentage < 32) return "Average";
      return "Above Average";
    }
  };

  const generateRecommendations = (bodyFatPercentage, genderType, fitnessLevelType) => {
    const recs = [];

    // Fitness level specific intro advice
    if (fitnessLevelType === "beginner") {
      recs.push("🌟 As a beginner, focus on building healthy habits first");
    } else if (fitnessLevelType === "intermediate") {
      recs.push("💪 Continue building on your fitness foundation");
    } else {
      recs.push("🏆 Optimize your advanced training for body composition");
    }

    if (genderType === "male") {
      if (bodyFatPercentage < 6) {
        recs.push("Extremely low body fat - may affect hormone production");
        recs.push("Consider increasing healthy fats in diet");
        recs.push("Monitor energy levels and recovery");
        if (fitnessLevelType === "beginner") {
          recs.push("Consult with a nutrition professional immediately");
        }
      } else if (bodyFatPercentage < 14) {
        recs.push("Excellent athletic body fat range");
        if (fitnessLevelType === "beginner") {
          recs.push("Focus on learning proper form before intensity");
          recs.push("Start with bodyweight exercises and light weights");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Continue structured strength training program");
          recs.push("Consider periodized training for muscle preservation");
        } else {
          recs.push("Optimize training periodization and recovery");
          recs.push("Consider advanced techniques like deload weeks");
        }
      } else if (bodyFatPercentage < 18) {
        recs.push("Good fitness level body fat percentage");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with 3x/week full-body workouts");
          recs.push("Add 20-30 minutes cardio 2-3x/week");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Increase cardio to 4-5x/week for fat loss");
          recs.push("Maintain strength training 3-4x/week");
        } else {
          recs.push("Implement advanced cardio techniques (HIIT, fasted cardio)");
          recs.push("Use precise macro tracking for body recomposition");
        }
      } else if (bodyFatPercentage < 25) {
        recs.push("Average body fat range for men");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with walking 30 minutes daily");
          recs.push("Learn basic compound movements with guidance");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Increase exercise to 4-5x/week consistently");
          recs.push("Combine cardio and strength training");
        } else {
          recs.push("Implement comprehensive periodized program");
          recs.push("Consider cutting phases with precise calorie tracking");
        }
      } else {
        recs.push("Consider reducing body fat for health benefits");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with 15-20 minute walks daily");
          recs.push("Focus on small, sustainable dietary changes");
          recs.push("Consider working with a trainer initially");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Create 300-500 calorie daily deficit");
          recs.push("Include both cardio and resistance training");
        } else {
          recs.push("Use advanced periodization and diet cycling");
          recs.push("Consider supervised extreme cutting protocols");
        }
      }
    } else {
      if (bodyFatPercentage < 16) {
        recs.push("Very lean, even for athletic women");
        recs.push("Monitor menstrual health at very low body fat");
        recs.push("Ensure adequate nutrition for hormonal balance");
        if (fitnessLevelType === "beginner") {
          recs.push("Work with healthcare provider to ensure safety");
        }
      } else if (bodyFatPercentage < 21) {
        recs.push("Athletic body fat range for women");
        if (fitnessLevelType === "beginner") {
          recs.push("Learn proper form with bodyweight exercises");
          recs.push("Focus on consistency over intensity");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Continue balanced strength and cardio routine");
          recs.push("Consider sport-specific training");
        } else {
          recs.push("Optimize periodization around menstrual cycle");
          recs.push("Use advanced recovery and nutrition protocols");
        }
      } else if (bodyFatPercentage < 25) {
        recs.push("Good fitness-level body fat range for women");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with 2-3 full-body workouts per week");
          recs.push("Add walking or light cardio on off days");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Increase resistance training to build lean mass");
          recs.push("Maintain consistent cardio routine");
        } else {
          recs.push("Implement advanced body recomposition protocols");
          recs.push("Consider strength-focused periodization");
        }
      } else if (bodyFatPercentage < 32) {
        recs.push("Average body fat range for women");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with 20-30 minute walks daily");
          recs.push("Focus on whole foods and portion awareness");
        } else if (fitnessLevelType === "intermediate") {
          recs.push("Increase activity to 5-6x/week gradually");
          recs.push("Combine strength training with cardio");
        } else {
          recs.push("Use periodized fat loss with preservation phases");
          recs.push("Track macros and training load precisely");
        }
      } else {
        recs.push("Consider consulting healthcare provider");
        if (fitnessLevelType === "beginner") {
          recs.push("Start with gentle, low-impact activities");
          recs.push("Focus on building sustainable habits");
          recs.push("Consider working with qualified professionals");
        } else {
          recs.push("Implement structured progressive program");
          recs.push("Use data-driven approach to track progress");
        }
      }
    }

    // Fitness level specific measurement advice
    if (fitnessLevelType === "beginner") {
      recs.push("Re-measure every 6-8 weeks as changes take time");
      recs.push("Focus on how you feel and energy levels, not just numbers");
    } else if (fitnessLevelType === "intermediate") {
      recs.push("Re-measure every 4-6 weeks to track progress");
      recs.push("Compare with progress photos and measurements");
    } else {
      recs.push("Re-measure every 2-4 weeks during focused phases");
      recs.push("Use body fat % alongside performance metrics");
    }

    recs.push("Body fat percentage is more important than weight alone");
    setRecommendations(recs);
  };

  const getShareUrl = () => {
    if (!bodyFat) return '';

    const params = new URLSearchParams({
      height,
      neck,
      waist,
      gender,
      fitnessLevel,
      unit,
      bodyFat: bodyFat.toString(),
      category: encodeURIComponent(category)
    });

    if (gender === "female" && hip) {
      params.set('hip', hip);
    }

    return `${window.location.origin}/calculators/body-fat?${params.toString()}`;
  };

  const resetCalculator = () => {
    setHeight("");
    setNeck("");
    setWaist("");
    setHip("");
    setGender("male");
    setFitnessLevel("intermediate");
    setUnit("metric");
    setBodyFat(null);
    setCategory("");
    setLeanMass(null);
    setRecommendations([]);
    setIsSharedResult(false);

    // Clear URL parameters
    window.history.replaceState({}, '', '/calculators/body-fat');
  };

  return (
    <div className="wrap py-10 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
        {/* Calculator Form */}
        <div className="self-start bg-gray-100 p-5 sm:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Calculate Your Body Fat</h2>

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

          {/* Fitness Level Selection */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Fitness Level
            </label>
            <select
              value={fitnessLevel}
              onChange={(e) => setFitnessLevel(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
            >
              {Object.entries(fitnessLevels).map(([key, level]) => (
                <option key={key} value={key}>
                  {level.label}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-600 mt-1">
              {fitnessLevels[fitnessLevel]?.description}
            </p>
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

          {/* Neck Input */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Neck Circumference ({unit === "metric" ? "cm" : "inches"})
            </label>
            <input
              type="number"
              value={neck}
              onChange={(e) => setNeck(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              placeholder={unit === "metric" ? "e.g., 37" : "e.g., 14.5"}
              step="0.1"
            />
            <p className="text-xs text-gray-600 mt-1">Measure just below the Adam's apple</p>
          </div>

          {/* Waist Input */}
          <div className="mb-6">
            <label className="block mb-1.5 font-medium">
              Waist Circumference ({unit === "metric" ? "cm" : "inches"})
            </label>
            <input
              type="number"
              value={waist}
              onChange={(e) => setWaist(e.target.value)}
              className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
              placeholder={unit === "metric" ? "e.g., 84" : "e.g., 33"}
              step="0.1"
            />
            <p className="text-xs text-gray-600 mt-1">
              {gender === "male" ? "Measure at navel level" : "Measure at narrowest point"}
            </p>
          </div>

          {/* Hip Input (Female only) */}
          {gender === "female" && (
            <div className="mb-6">
              <label className="block mb-1.5 font-medium">
                Hip Circumference ({unit === "metric" ? "cm" : "inches"})
              </label>
              <input
                type="number"
                value={hip}
                onChange={(e) => setHip(e.target.value)}
                className="w-full border border-gray-400 bg-white px-3 py-3 text-lg"
                placeholder={unit === "metric" ? "e.g., 95" : "e.g., 37"}
                step="0.1"
              />
              <p className="text-xs text-gray-600 mt-1">Measure at widest point</p>
            </div>
          )}

          {/* Calculate Button */}
          <button
            onClick={calculateBodyFat}
            className="btn w-full text-lg"
          >
            Calculate Body Fat
          </button>

          {bodyFat && (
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
          {bodyFat && (
            <>
              <div className="border-t-2 border-ink pt-5">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Results</h3>

                <div className="space-y-4">
                  <div className="bg-ink text-white p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold">Body Fat Percentage</h4>
                        <p className="text-sm">{category}</p>
                      </div>
                      <div className="display text-5xl">{bodyFat}%</div>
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
                title="Body Fat Calculator Results"
                description={`Body Fat: ${bodyFat}% (${category})`}
                url={getShareUrl()}
              />
            </>
          )}

          {/* Information */}
          <div className="border-t-2 border-ink pt-5">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Understanding Body Fat</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                This calculator uses the <strong>U.S. Navy method</strong>, which estimates body fat percentage based on circumference measurements.
              </p>
              <div className="">
                <h4 className="font-semibold mb-2">Measurement Tips:</h4>
                <ul className="text-sm space-y-1">
                  <li><strong>Neck:</strong> Just below the Adam's apple</li>
                  <li><strong>Waist (Men):</strong> At navel level</li>
                  <li><strong>Waist (Women):</strong> At narrowest point</li>
                  <li><strong>Hips (Women):</strong> At widest point</li>
                  <li><strong>Tips:</strong> Measure in the morning, use a flexible tape measure</li>
                </ul>
              </div>
              <div className="">
                <h4 className="font-semibold mb-2">Body Fat Ranges:</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="font-medium">Men:</h5>
                    <ul className="space-y-1">
                      <li>Athletic: 6-13%</li>
                      <li>Fitness: 14-17%</li>
                      <li>Average: 18-24%</li>
                      <li>Above Average: 25%+</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium">Women:</h5>
                    <ul className="space-y-1">
                      <li>Athletic: 16-20%</li>
                      <li>Fitness: 21-24%</li>
                      <li>Average: 25-31%</li>
                      <li>Above Average: 32%+</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="lg:col-span-2">
          <MedicalDisclaimer calculatorType="Body Fat calculator" />
        </div>
      </div>
    </div>
  );
}
