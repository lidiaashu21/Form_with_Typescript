import { TextField } from "../components/textField";
import { NumberField } from "../components/numberField";
import { Field } from "../schema/types";

type FormValue = string | number | boolean | null;

type Props = {
  field: Field;
  value: FormValue;
  setValue: (name: string, value: FormValue) => void;
  values: Record<string, FormValue>;
};

export function FieldRender({ field, value, setValue, values }: Props) {
  // ✅ Handle dependsOn safely
  if (field.dependsOn?.length) {
    const visible = field.dependsOn.every(
      (d) => values[d] !== undefined && values[d] !== null,
    );
    if (!visible) return null;
  }

  // ✅ Handle NUMBER field separately (best fix for TS)
  if (field.type === "number") {
    const safeValue = typeof value === "number" ? value : 0;

    return (
      <div className="mb-4">
        <label className="block mb-1 font-medium">{field.label}</label>
        <NumberField
          value={safeValue}
          onChange={(v) => setValue(field.name, v)}
        />
      </div>
    );
  }
  // ✅ Default: TEXT field
  if (field.type === "text") {
    if (typeof value !== "string") return null;

    return (
      <div className="mb-4">
        <label className="block mb-1 font-medium">{field.label}</label>
        <TextField value={value} onChange={(v) => setValue(field.name, v)} />
      </div>
    );
  }

  return null;
}
