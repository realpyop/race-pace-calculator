import { predictTime } from "../lib/predict";
import { formatDuration, formatPace } from "../lib/time";
import { RACES } from "../lib/units";
import type { Unit } from "../lib/units";

type PredictionsProps = {
  runnerTimeSec: number;
  runnerDistanceKm: number;
  unit: Unit;
};

export function Predictions(props: PredictionsProps) {
  return (
    <table>
      <thead>
        <tr>
          <th>Race</th>
          <th>Time</th>
          <th>Pace</th>
        </tr>
      </thead>
      <tbody>
        {RACES.map((race) => {
          const time = predictTime(props.runnerTimeSec, props.runnerDistanceKm, race.km);
          const pace = time / race.km;
          return (
            <tr key={race.label}>
              <td>{race.label}</td>
              <td>
                {formatDuration(time)}
                {race.km === props.runnerDistanceKm && " (your time)"}
              </td>
              <td>{formatPace(pace, props.unit)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
