export type FieldType = "text" | "number";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  defaultValue?: string | number;
  dependsOn?: string[];
};
export type FormSchema = {
  fields: Field[];
};
