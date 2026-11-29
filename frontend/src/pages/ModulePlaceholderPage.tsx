
import {
  ArrowLeft,
  Wind,
  Footprints,
  Bike,
  PersonStanding,
  Home,
} from "lucide-react";
import { useState } from "react";
import { useForecast } from "../hooks/useForecast";
import type { NavItem, NavSectionId } from "../types/airaware";

interface ModulePlaceholderPageProps {
  module: NavItem;
  onBackToDashboard: (section: NavSectionId) => void;
}

export function ModulePlaceholderPage({
  module,
  onBackToDashboard,
}: ModulePlaceholderPageProps) {
  const [activity, setActivity] = useState("Walking");
  const [duration, setDuration] = useState("30");
  const [sensitivity, setSensitivity] = useState("No known sensitivity");
  const [indoorPM25, setIndoorPM25] = useState("12");
  const [indoorPM10, setIndoorPM10] = useState("25");
  const [indoorSource, setIndoorSource] = useState("Manual sensor reading");
  const [transport, setTransport] = useState("Bus");
  const [distance, setDistance] = useState("10");
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantAnswer, setAssistantAnswer] = useState("");
  const forecast = useForecast(17.6868, 83.2185);
  const isOutdoorAdvisor = module.id === "outdoor-activity-advisor";

  const hourly = forecast.data?.hourly;
  const now = new Date();

  // Find the next forecast hour
  const currentIndex = hourly
    ? hourly.time.findIndex(
        (time) => new Date(time).getTime() >= now.getTime()
      )
    : -1;

  const currentPM25 =
    currentIndex >= 0 ? hourly?.pm2_5[currentIndex] : undefined;

  // Find the lowest PM2.5 value among the remaining forecast hours
  const futureValues =
    hourly && currentIndex >= 0
      ? hourly.pm2_5
          .map((value, index) => ({ value, index }))
          .filter((item) => item.index >= currentIndex)
      : [];

  const bestHour = futureValues.length
    ? futureValues.reduce((best, item) =>
        item.value < best.value ? item : best
      )
    : null;

  // Demo recommendation rule, not an official health threshold
  const recommendation =
    currentPM25 === undefined
      ? "No upcoming hourly forecast is available. Please check local air quality before planning your activity."
      : currentPM25 > 35
        ? "The forecast PM2.5 level is above this demo's reference value. Consider reducing prolonged outdoor activity or choosing an indoor alternative."
        : "The forecast PM2.5 level is below this demo's reference value. Check local conditions and take normal precautions before going outside.";

  const householdAdvice =
    sensitivity === "No known sensitivity"
      ? "Follow general precautions and avoid unnecessary exposure."
      : `Extra caution is suggested because your household selection is ${sensitivity}. Consider shorter outdoor exposure and an indoor alternative if needed.`;
    if (module.id === "indoor-air-quality-coach") {
    const pm25 = Number(indoorPM25);
    const pm10 = Number(indoorPM10);

    const validReadings =
      indoorPM25.trim() !== "" &&
      indoorPM10.trim() !== "" &&
      Number.isFinite(pm25) &&
      Number.isFinite(pm10) &&
      pm25 >= 0 &&
      pm10 >= 0;

    const needsAttention =
      validReadings && (pm25 > 15 || pm10 > 45);

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-emerald-800 bg-[#0b1c14] p-6">
          <h2 className="text-2xl font-bold text-emerald-50">
            Indoor Air Quality Coach
          </h2>
          <p className="mt-2 text-sm text-emerald-200">
            Understand indoor pollution and get practical steps to improve
            the air inside your home.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
          <h3 className="text-lg font-semibold text-emerald-50">
            Enter Indoor Readings
          </h3>

          <p className="text-sm text-emerald-300">
            Enter values from your own indoor air-quality monitor.
            Demo values are provided initially.
          </p>

          <label className="block text-sm text-emerald-200">
            PM2.5 (µg/m³)
            <input
              type="number"
              min="0"
              value={indoorPM25}
              onChange={(e) => setIndoorPM25(e.target.value)}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            />
          </label>

          <label className="block text-sm text-emerald-200">
            PM10 (µg/m³)
            <input
              type="number"
              min="0"
              value={indoorPM10}
              onChange={(e) => setIndoorPM10(e.target.value)}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            />
          </label>

          <label className="block text-sm text-emerald-200">
            Reading source
            <select
              value={indoorSource}
              onChange={(e) => setIndoorSource(e.target.value)}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            >
              <option>Manual sensor reading</option>
              <option>Demo values for demonstration</option>
            </select>
          </label>
        </section>

        <section className="space-y-3 rounded-2xl border border-emerald-700 bg-[#0b1c14] p-5">
          <h3 className="text-lg font-semibold text-emerald-50">
            Indoor Air Assessment
          </h3>

          {!validReadings ? (
            <p className="text-sm text-red-400">
              Enter valid non-negative PM2.5 and PM10 readings.
            </p>
          ) : (
            <>
              <p className="text-emerald-200">
                PM2.5: {pm25} µg/m³
              </p>
              <p className="text-emerald-200">
                PM10: {pm10} µg/m³
              </p>

              <h4 className="font-semibold text-emerald-200">
                {needsAttention
                  ? "Attention recommended"
                  : "Below the demo reference values"}
              </h4>

              <p className="text-sm text-emerald-100">
                {needsAttention
                  ? "One or both particle readings are above this demo's reference values. Reduce indoor pollution sources and consider suitable air filtration."
                  : "Both readings are below this demo's reference values. Continue good indoor air practices and monitor changes."}
              </p>

              <h4 className="font-semibold text-emerald-200">
                Recommended actions and why
              </h4>

              <ul className="list-disc space-y-2 pl-5 text-sm text-emerald-100">
                <li>
                  Use a properly sized HEPA air purifier to help remove
                  airborne particles.
                </li>
                <li>
                  Use a kitchen exhaust fan while cooking because cooking
                  can release particles indoors.
                </li>
                <li>
                  Avoid indoor smoking, incense and unnecessary burning.
                </li>
                <li>
                  Open windows for ventilation only when outdoor air is
                  cleaner than indoor air.
                </li>
                <li>
                  Clean dusty surfaces with a damp cloth to reduce
                  resuspended dust.
                </li>
              </ul>

              <p className="text-xs text-amber-300">
                Source: {indoorSource}. These are user-entered readings,
                not live sensor data. The 15 and 45 µg/m³ values are
                illustrative demo reference values, not an official
                real-time indoor health classification. A single reading
                cannot establish that a room is safe.
              </p>
            </>
          )}
        </section>

        <button
          onClick={() => onBackToDashboard("dashboard")}
          className="flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-200"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      </div>
    );
  }
    if (module.id === "sustainable-daily-planner") {
    const km = Number(distance);
    const validDistance = distance.trim() !== "" &&
      Number.isFinite(km) && km > 0 && km <= 500;

    const factors: Record<string, number> = {
      "Private car": 0.192,
      Bus: 0.089,
      "Two-wheeler": 0.103,
      Cycling: 0,
      Walking: 0,
    };

    const carEmission = validDistance ? km * factors["Private car"] : 0;
    const selectedEmission = validDistance ? km * factors[transport] : 0;
    const saved = Math.max(0, carEmission - selectedEmission);

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-emerald-800 bg-[#0b1c14] p-6">
          <h2 className="text-2xl font-bold text-emerald-50">
            Sustainable Daily Planner
          </h2>
          <p className="mt-2 text-sm text-emerald-200">
            Plan cleaner journeys and understand how your travel choices
            can reduce estimated carbon emissions.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
          <h3 className="text-lg font-semibold text-emerald-50">
            Plan Your Journey
          </h3>

          <label className="block text-sm text-emerald-200">
            One-way travel distance (km)
            <input
              type="number"
              min="0.1"
              max="500"
              step="0.1"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            />
          </label>

          <label className="block text-sm text-emerald-200">
            Choose transport
            <select
              value={transport}
              onChange={(e) => setTransport(e.target.value)}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            >
              <option>Private car</option>
              <option>Bus</option>
              <option>Two-wheeler</option>
              <option>Cycling</option>
              <option>Walking</option>
            </select>
          </label>
        </section>

        <section className="space-y-3 rounded-2xl border border-emerald-700 bg-[#0b1c14] p-5">
          <h3 className="text-lg font-semibold text-emerald-50">
            Your Environmental Impact
          </h3>

          {validDistance ? (
            <>
              <p className="text-sm text-emerald-200">
                Estimated car emissions: {carEmission.toFixed(3)} kg CO₂
              </p>
              <p className="text-sm text-emerald-200">
                Selected transport emissions: {selectedEmission.toFixed(3)} kg CO₂
              </p>

              <div className="rounded-xl border border-emerald-800 bg-[#08150f] p-4">
                <h4 className="font-semibold text-emerald-300">
                  Estimated CO₂ saved
                </h4>
                <p className="mt-2 text-3xl font-bold text-emerald-100">
                  {saved.toFixed(3)} kg
                </p>
              </div>

              <p className="text-sm text-emerald-100">
                {transport === "Private car"
                  ? "You selected a private car. Consider public transport, cycling or walking where practical to reduce emissions."
                  : `Choosing ${transport.toLowerCase()} instead of a private car can reduce estimated travel emissions for this journey.`}
              </p>
            </>
          ) : (
            <p className="text-sm text-red-400">
              Enter a distance greater than zero and no more than 500 km.
            </p>
          )}

          <p className="text-xs text-amber-300">
            Estimates use illustrative emission factors per passenger-km:
            car 192 g, bus 89 g, two-wheeler 103 g. Cycling and walking
            are assigned zero direct travel emissions. Actual emissions
            vary by vehicle, occupancy, fuel and route. This is an
            estimate, not a measured carbon saving.
          </p>
        </section>

        <button
          onClick={() => onBackToDashboard("dashboard")}
          className="flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-200"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      </div>
    );
  }
    if (module.id === "ai-assistant") {
    const askAssistant = () => {
      const q = assistantQuestion.toLowerCase();

      if (!q.trim()) {
        setAssistantAnswer("Please enter a question first.");
      } else if (
        q.includes("pm2.5") ||
        q.includes("pm10") ||
        q.includes("pollution")
      ) {
        setAssistantAnswer(
          "PM2.5 consists of very fine particles that can enter deep into the lungs. PM10 includes larger inhalable particles. Reduce exposure when particle levels are elevated, avoid unnecessary outdoor exertion, and use suitable indoor filtration."
        );
      } else if (
        q.includes("exercise") ||
        q.includes("walk") ||
        q.includes("running") ||
        q.includes("outside")
      ) {
        setAssistantAnswer(
          "Before outdoor exercise, check recent local monitoring data and the hourly forecast. If pollution is elevated, reduce exercise intensity or duration, or choose an indoor activity. Children, older adults and people with respiratory conditions may need extra caution."
        );
      } else if (
        q.includes("indoor") ||
        q.includes("home") ||
        q.includes("room")
      ) {
        setAssistantAnswer(
          "Avoid indoor smoking and unnecessary burning. Use a kitchen exhaust fan while cooking, reduce dust with damp cleaning, and consider a correctly sized HEPA purifier. Ventilate when outdoor air is cleaner."
        );
      } else if (
        q.includes("bus") ||
        q.includes("car") ||
        q.includes("transport") ||
        q.includes("carbon")
      ) {
        setAssistantAnswer(
          "Public transport, carpooling, cycling and walking where practical can reduce transport emissions. Combining errands into one trip can also reduce unnecessary vehicle use."
        );
      } else {
        setAssistantAnswer(
          "Start by checking local air-quality measurements and forecasts. Identify the main pollutant, reduce exposure when levels are elevated, improve indoor filtration and ventilation when outdoor air is cleaner, and prefer lower-emission travel options."
        );
      }
    };

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-emerald-800 bg-[#0b1c14] p-6">
          <h2 className="text-2xl font-bold text-emerald-50">
            AirAware AI Assistant
          </h2>
          <p className="mt-2 text-sm text-emerald-200">
            Ask questions about air pollution, health precautions,
            indoor air and sustainable daily habits.
          </p>
        </section>

        <section className="space-y-4 rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
          <label className="block text-sm text-emerald-200">
            Ask your question
            <textarea
              value={assistantQuestion}
              onChange={(e) => setAssistantQuestion(e.target.value)}
              placeholder="Example: How can I improve air quality inside my home?"
              rows={4}
              className="mt-2 w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-white"
            />
          </label>

          <button
            onClick={askAssistant}
            className="rounded-lg bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-500"
          >
            Ask AirAware Assistant
          </button>

          {assistantAnswer && (
            <div className="rounded-xl border border-emerald-700 bg-[#08150f] p-4">
              <h3 className="font-semibold text-emerald-300">
                AirAware Recommendation
              </h3>
              <p className="mt-3 text-sm leading-6 text-emerald-100">
                {assistantAnswer}
              </p>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
          <h3 className="font-semibold text-emerald-200">
            Try asking
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-emerald-100">
            <li>What is PM2.5?</li>
            <li>Is outdoor exercise a good idea during pollution?</li>
            <li>How can I improve indoor air quality?</li>
            <li>How does public transport reduce emissions?</li>
          </ul>
        </section>

        <p className="text-xs text-amber-300">
          This MVP uses predefined, rule-based guidance. It is not a
          Gemini-powered generative AI model and does not replace
          professional medical advice.
        </p>

        <button
          onClick={() => onBackToDashboard("dashboard")}
          className="flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-200"
        >
          <ArrowLeft size={16} /> Back to Dashboard
        </button>
      </div>
    );
  }
  if (!isOutdoorAdvisor) {
    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-emerald-800/60 bg-[#0b1c14] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-emerald-50">
            {module.label}
          </h2>
          <p className="mt-2 text-sm text-emerald-200/80">
            {module.description}
          </p>
          <button
            onClick={() => onBackToDashboard("dashboard")}
            className="mt-6 flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-sm"
          >
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <p className="mt-6 text-sm text-emerald-300">
            This module is under development.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-emerald-800/60 bg-gradient-to-br from-[#0e291d] to-[#07140e] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <Wind className="h-8 w-8 text-emerald-400" />
          <div>
            <p className="text-xs uppercase tracking-wider text-emerald-400">
              AirAware AI
            </p>
            <h2 className="text-2xl font-bold text-emerald-50">
              Outdoor Activity Advisor
            </h2>
          </div>
        </div>
        <p className="mt-4 text-sm text-emerald-200/80">
          Plan outdoor activities using hourly pollution forecasts.
        </p>
      </section>

      {/* Activity Details */}
      <section className="space-y-5 rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
        <h3 className="text-lg font-semibold text-emerald-50">
          Your Activity Details
        </h3>

        <div>
          <label className="mb-2 block text-sm text-emerald-200">
            Choose your activity
          </label>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className="w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-emerald-50"
          >
            <option>Walking</option>
            <option>Running</option>
            <option>Cycling</option>
            <option>Outdoor exercise</option>
            <option>Commuting</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm text-emerald-200">
            Planned duration (minutes)
          </label>
          <input
            type="number"
            min="1"
            max="1440"
            step="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="Enter minutes (e.g. 25)"
            className="w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-emerald-50"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm text-emerald-200">
            Household sensitivity
          </label>
          <select
            value={sensitivity}
            onChange={(e) => setSensitivity(e.target.value)}
            className="w-full rounded-lg border border-emerald-800 bg-[#08150f] p-3 text-emerald-50"
          >
            <option>No known sensitivity</option>
            <option>Children</option>
            <option>Older adults</option>
            <option>Asthma or respiratory sensitivity</option>
          </select>
        </div>

        <div className="rounded-xl border border-emerald-800 bg-[#08150f] p-4">
          <h4 className="font-semibold text-emerald-200">
            Your selected plan
          </h4>
          <p className="mt-2 text-sm text-emerald-300">
            Activity: {activity}
          </p>
          <p className="text-sm text-emerald-300">
            Duration: {duration} minutes
          </p>
          <p className="text-sm text-emerald-300">
            Household: {sensitivity}
          </p>
        </div>
      </section>

      {/* Intelligent Recommendation */}
      <section className="space-y-4 rounded-2xl border border-emerald-700 bg-[#0b1c14] p-5">
        <h3 className="text-lg font-semibold text-emerald-50">
          Your Intelligent Recommendation
        </h3>

        {forecast.loading && (
          <p className="text-sm text-emerald-300">
            Analysing air quality forecast...
          </p>
        )}

        {forecast.error && (
          <p className="text-sm text-red-400">
            Recommendation unavailable: {forecast.error}
          </p>
        )}

        {forecast.data && (
          <>
            <div className="rounded-xl border border-emerald-800 bg-[#08150f] p-4">
              <h4 className="font-semibold text-emerald-200">
                Recommended action
              </h4>
              <p className="mt-2 text-sm text-emerald-100">
                {recommendation}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-800 bg-[#08150f] p-4">
              <h4 className="font-semibold text-emerald-200">
                Why this recommendation?
              </h4>
              <p className="mt-2 text-sm text-emerald-100">
                The recommendation uses the upcoming forecast PM2.5 value
                and your selected household sensitivity.
              </p>
              <p className="mt-2 text-sm text-emerald-300">
                {householdAdvice}
              </p>
            </div>

            {currentPM25 !== undefined && (
              <p className="text-sm text-emerald-300">
                Next forecast PM2.5: {currentPM25} µg/m³
              </p>
            )}

            {bestHour && hourly && (
              <div className="rounded-xl border border-emerald-800 bg-[#08150f] p-4">
                <h4 className="font-semibold text-emerald-200">
                  Lowest forecast pollution hour
                </h4>
                <p className="mt-2 text-sm text-emerald-100">
                  {hourly.time[bestHour.index].slice(11, 16)}
                </p>
                <p className="text-sm text-emerald-300">
                  PM2.5: {bestHour.value} µg/m³
                </p>
              </div>
            )}

            <p className="text-xs text-amber-300">
              This is demo planning guidance using a 35 µg/m³ reference
              value, not an official CPCB health threshold. Forecasts
              are uncertain and do not guarantee that outdoor activity
              is safe. The lowest-pollution hour is not necessarily
              the best time for your full activity duration.
            </p>
          </>
        )}
      </section>

      {/* Hourly Forecast */}
      <section className="space-y-4 rounded-2xl border border-emerald-900 bg-[#0b1c14] p-5">
        <h3 className="text-lg font-semibold text-emerald-50">
          Hourly Air Pollution Forecast
        </h3>

        {forecast.loading && (
          <p className="text-sm text-emerald-300">
            Loading forecast...
          </p>
        )}

        {forecast.error && (
          <p className="text-sm text-red-400">
            Forecast error: {forecast.error}
          </p>
        )}

        {forecast.data && (
          <>
            <p className="text-xs text-emerald-300">
              Source: {forecast.data.source}
            </p>
            <p className="text-xs text-amber-300">
              Model forecast, not a live station measurement. These
              readings are not official CPCB AQI values.
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-emerald-300">
                  <tr>
                    <th className="p-2">Time</th>
                    <th className="p-2">PM2.5</th>
                    <th className="p-2">PM10</th>
                  </tr>
                </thead>
                <tbody>
                  {forecast.data.hourly.time.map((time, index) => (
                    <tr key={time} className="border-t border-emerald-900">
                      <td className="p-2 text-emerald-200">
                        {time.split("T")[1]}
                      </td>
                      <td className="p-2 text-emerald-50">
                        {forecast.data?.hourly.pm2_5[index] ?? "N/A"}
                      </td>
                      <td className="p-2 text-emerald-50">
                        {forecast.data?.hourly.pm10[index] ?? "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-emerald-300">
              Location: Visakhapatnam demo coordinates
            </p>
          </>
        )}
      </section>

      {/* Activity icons */}
      <div className="flex flex-wrap gap-2 text-xs text-emerald-300">
        <span className="flex items-center gap-1">
          <Footprints size={14} /> Walking
        </span>
        <span className="flex items-center gap-1">
          <Bike size={14} /> Cycling
        </span>
        <span className="flex items-center gap-1">
          <PersonStanding size={14} /> Exercise
        </span>
        <span className="flex items-center gap-1">
          <Home size={14} /> Indoor alternative
        </span>
      </div>

      <button
        onClick={() => onBackToDashboard("dashboard")}
        className="flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2 text-sm text-emerald-200"
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>
    </div>
  );
}
