import { useForm } from "../hooks/useForm";
import { FieldRender } from "./fieldRenderer";
import { FormSchema } from "../schema/types";

type Props = {
  schema: FormSchema;
};

export function FormRenderer({ schema }: Props) {
  const { values, setValue } = useForm(schema); // ✅ use setValue (single setter)

  return (
    <>
      <form className="max-w-5xl mx-auto mt-6 px-6 py-2 bg-white rounded-xl shadow-lg">
        <h1 className="py-6 text-2xl"> Form_Platform_with_Typescript</h1>
        {schema.fields.map((field) => (
          <FieldRender
            key={field.name}
            field={field}
            value={values[field.name]} // ✅ safe indexing
            setValue={setValue}
            values={values}
          />
        ))}

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 text-white p-2 rounded-lg"
        >
          Submit
        </button>
      </form>
    </>
  );
}
