import { useState } from "react";

import { convertMileToKm, FIVE_KM } from "./lib/units";
import type { Unit } from "./lib/units";
import { parseTime, formatDuration } from "./lib/time";
import { validateRaceInput } from "./lib/validate";
import { predictTime } from "./lib/predict";

import { RaceInput } from "./components/RaceInput";
import { Predictions } from "./components/Predictions";
import { Zones } from "./components/Zones";
import { Splits } from "./components/Splits";
import { UnitToggle } from "./components/UnitToggle";

function App() {
  // TIME
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [seconds, setSeconds] = useState("");

  // DISTANCE
  const [distanceKm, setDistanceKm] = useState(String(FIVE_KM));

  // Custom UNIT
  const [customDistance, setCustomDistance] = useState("");
  const [customUnit, setCustomUnit] = useState<Unit>("km");

  // validateRaceInput
  const h = Number(hours);
  const m = Number(minutes);
  const s = Number(seconds);
  let distance = Number(distanceKm);
  if (distanceKm === "custom") {
    if (customUnit === "mi") {
      distance = convertMileToKm(Number(customDistance));
    } else {
      distance = Number(customDistance);
    }
  }

  // DISPLAY UNIT BUTTON
  const [displayUnit, setDisplayUnit] = useState<Unit>("mi");

  // Constants for other components
  const result = validateRaceInput(h, m, s, distance);
  const totalSec = parseTime(h, m, s);
  const runner5kSec = predictTime(totalSec, distance, FIVE_KM);

  return (
    <main>
      <h1>Race Pace Calculator</h1>
      <RaceInput
        hours={hours}
        minutes={minutes}
        seconds={seconds}
        distanceKm={distanceKm}
        customDistance={customDistance}
        customUnit={customUnit}
        onHoursChange={setHours}
        onMinutesChange={setMinutes}
        onSecondsChange={setSeconds}
        onDistanceChange={setDistanceKm}
        onCustomDistanceChange={setCustomDistance}
        onCustomUnitChange={setCustomUnit}
      />
      <br />
      {result.ok ? (
        <>
          <UnitToggle unit={displayUnit} onUnitChange={setDisplayUnit} />
          <p> Your time: {formatDuration(totalSec)}</p>
          <p> Your distace: {distance.toFixed(2)} KM </p>
          <Predictions runnerTimeSec={totalSec} runnerDistanceKm={distance} unit={displayUnit} />
          <p>Predictions assume you've trained for that distance.</p>
          <Zones runner5kSec={runner5kSec} unit={displayUnit} />
          <p>Long Run: use Easy Run pace</p>
          <Splits runnerTimeSec={totalSec} runnerDistanceKm={distance} unit={displayUnit} />
        </>
      ) : (
        <p>{result.message}</p>
      )}
    </main>
  );
}

export default App;
