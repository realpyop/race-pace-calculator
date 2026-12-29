import { formatPace } from "../lib/time";
import { trainingZones } from "../lib/zones";

type ZonesProps = {
  runner5kSec: number;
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
                {formatPace(zone.fastSecPerKm, "mi")} - {formatPace(zone.slowSecPerKm, "mi")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
