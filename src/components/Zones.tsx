import { formatPace } from "../lib/time";
import { trainingZones } from "../lib/zones";
import type { Unit } from "../lib/units";

type ZonesProps = {
  runner5kSec: number;
  unit: Unit;
};

export function Zones(props: ZonesProps) {
  return (
    <>
      <table>
        <thead>
          <tr>
            <th> Zone </th>
            <th> Pace range</th>
          </tr>
        </thead>
        <tbody>
          {trainingZones(props.runner5kSec).map((zone) => (
            <tr key={zone.name}>
              <td>{zone.name}</td>
              <td>
                {formatPace(zone.fastSecPerKm, props.unit)} -{" "}
                {formatPace(zone.slowSecPerKm, props.unit)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
