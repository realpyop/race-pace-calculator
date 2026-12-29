import { predictTime } from "../lib/predict";
import { formatDuration, formatPace } from "../lib/time";
import { RACES } from "../lib/units";

type PredictionsProps = {
  runnerTimeSec: number;
  runnerDistanceKm: number;
};

export function Predictions(props: PredictionsProps) {
  return (
    <table>
      <thead>
        <tr>
          <tr>Race</tr>
          <tr>Time</tr>
          <tr>Pace</tr>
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
              <td>{formatPace(pace, "mi")}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
