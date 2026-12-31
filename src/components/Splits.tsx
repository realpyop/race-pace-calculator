import { useState } from "react";
import { KM_PER_MILE, MARATHON_KM, RACES, convertKmToMile } from "../lib/units";
import { predictTime } from "../lib/predict";
import { formatDuration, parseTime } from "../lib/time";
import { validateRaceInput, type ValidationResult } from "../lib/validate";
import { evenSplits } from "../lib/splits";
import type { Unit } from "../lib/units";

type SplitsProps = {
  runnerTimeSec: number;
  runnerDistanceKm: number;
  unit: Unit;
};

export function Splits(props: SplitsProps) {
  const [goalKm, setGoalKm] = useState(String(MARATHON_KM));
  const [goalHours, setGoalHours] = useState("");
  const [goalMinutes, setGoalMinutes] = useState("");
  const [goalSeconds, setGoalSeconds] = useState("");

  const predictSec = predictTime(props.runnerTimeSec, props.runnerDistanceKm, Number(goalKm));
  const usingPrediction = goalHours === "" && goalMinutes === "" && goalSeconds === "";
  const goalCheck: ValidationResult = usingPrediction
    ? { ok: true }
    : validateRaceInput(
        Number(goalHours),
        Number(goalMinutes),
        Number(goalSeconds),
        Number(goalKm),
      );
  const goalSec = usingPrediction
    ? predictSec
    : parseTime(Number(goalHours), Number(goalMinutes), Number(goalSeconds));

  const splitKm = props.unit === "mi" ? KM_PER_MILE : 1;

  return (
    <>
      <h2>Splits</h2>
      <label>
        Pick your Goal:
        <select value={goalKm} onChange={(e) => setGoalKm(e.target.value)}>
          {RACES.map((race) => (
            <option key={race.label} value={race.km}>
              {race.label}
            </option>
          ))}
        </select>
      </label>
      <form>
        <label>
          Goal Hours:
          <input
            type="number"
            value={goalHours}
            onChange={(e) => setGoalHours(e.target.value)}
          ></input>
        </label>
        <label>
          Goal Minutes:
          <input
            type="number"
            value={goalMinutes}
            onChange={(e) => setGoalMinutes(e.target.value)}
          ></input>
        </label>
        <label>
          Goal Seconds:
          <input
            type="number"
            value={goalSeconds}
            onChange={(e) => setGoalSeconds(e.target.value)}
          ></input>
        </label>
      </form>
      <p>Leave blank to use your predicted time: {formatDuration(predictSec)}</p>
      {goalCheck.ok ? (
        <table>
          <thead>
            <tr>
              <th>Split</th>
              <th>Distance</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {evenSplits(goalSec, Number(goalKm), splitKm).map((split) => (
              <tr key={split.splitNumber}>
                <td>{split.splitNumber}</td>
                <td>
                  {(props.unit === "mi"
                    ? convertKmToMile(split.cumulativeKm)
                    : split.cumulativeKm
                  ).toFixed(2)}{" "}
                  {props.unit}
                </td>
                <td>{formatDuration(split.cumulativeSec)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>{goalCheck.message}</p>
      )}
    </>
  );
}
