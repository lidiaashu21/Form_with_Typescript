import { FormRenderer } from "../src/renderer/formRenderer";
import { FormSchema } from "./schema/types";

const schema: FormSchema = {
  fields: [
    { name: "name", label: "Name", type: "text" },
    { name: "age", label: "Age", type: "number" },
    {
      name: "city",
      label: "City",
      type: "text",
      dependsOn: ["name"],
    },
  ],
};

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <FormRenderer schema={schema} />
    </div>
  );
}
