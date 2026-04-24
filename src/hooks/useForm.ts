import { useState } from "react";
import { FormSchema } from "../schema/types";
export function useForm(schema: FormSchema) {
  const initalValues: Record<string, unknown> = Object.fromEntries(
    schema.fields.map((f) => [f.name, f.defaultValue ?? ""]),
  );
  const [values, setValues] = useState(initalValues);
  const setValue = (name: string, value: unknown) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };
  return { values, setValue };
}
