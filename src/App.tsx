import { useState } from "react";

import { convertMileToKm, FIVE_KM } from "./lib/units";
import type { Unit } from "./lib/units";
import { parseTime, formatDuration } from "./lib/time";
import { validateRaceInput } from "./lib/validate";
import { RaceInput } from "./components/RaceInput";
import { Predictions } from "./components/Predictions";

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
  const result = validateRaceInput(h, m, s, distance);
  const totalSec = parseTime(h, m, s);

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
          <p> Your time: {formatDuration(totalSec)}</p>
          <p> Your distace: {distance.toFixed(2)} KM </p>
          <Predictions runnerTimeSec={totalSec} runnerDistanceKm={distance} />
          <p>Predictions assume you've trained for that distance.</p>
        </>
      ) : (
        <p>{result.message}</p>
      )}
    </main>
  );
}

export default App;
