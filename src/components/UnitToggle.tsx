import type { Unit } from "../lib/units";

type UnitToggleProps = {
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
};

export function UnitToggle(props: UnitToggleProps) {
  return (
    <>
      <button type="button" disabled={props.unit === "mi"} onClick={() => props.onUnitChange("mi")}>
        mi
      </button>
      <button type="button" disabled={props.unit === "km"} onClick={() => props.onUnitChange("km")}>
        km
      </button>
    </>
  );
}
