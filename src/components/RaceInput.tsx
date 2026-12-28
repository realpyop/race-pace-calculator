import { FIVE_KM, TEN_KM, MARATHON_KM, HALF_MARATHON_KM } from "../lib/units";
import type { Unit } from "../lib/units";

type RaceInputProps = {
  hours: string;
  minutes: string;
  seconds: string;
  distanceKm: string;
  customDistance: string;
  customUnit: Unit;
  onHoursChange: (value: string) => void;
  onMinutesChange: (value: string) => void;
  onSecondsChange: (value: string) => void;
  onDistanceChange: (value: string) => void;
  onCustomDistanceChange: (value: string) => void;
  onCustomUnitChange: (value: Unit) => void;
};

export function RaceInput(props: RaceInputProps) {
  return (
    <form>
      <label>
        Hours:
        <input
          type="number"
          value={props.hours}
          onChange={(e) => props.onHoursChange(e.target.value)}
        />
      </label>
      <br />
      <label>
        Minutes:
        <input
          type="number"
          value={props.minutes}
          onChange={(e) => props.onMinutesChange(e.target.value)}
        />
      </label>
      <br />
      <label>
        Seconds:
        <input
          type="number"
          value={props.seconds}
          onChange={(e) => props.onSecondsChange(e.target.value)}
        />
      </label>
      <br />
      <label>
        Distance:
        <select value={props.distanceKm} onChange={(e) => props.onDistanceChange(e.target.value)}>
          <option value={FIVE_KM}> 5K </option>
          <option value={TEN_KM}> 10K </option>
          <option value={HALF_MARATHON_KM}> HALF MARATHON</option>
          <option value={MARATHON_KM}> MARATHON</option>
          <option value="custom">Custom</option>
        </select>
        {props.distanceKm === "custom" && (
          <>
            <label>
              Custome distance:
              <input
                type="number"
                value={props.customDistance}
                onChange={(e) => props.onCustomDistanceChange(e.target.value)}
              />
            </label>
            <label>
              Unit:
              <select
                value={props.customUnit}
                onChange={(e) => props.onCustomUnitChange(e.target.value as Unit)}
              >
                <option value="km"> KILOMETERS </option>
                <option value="mi"> MILES </option>
              </select>
            </label>
          </>
        )}
      </label>
    </form>
  );
}
