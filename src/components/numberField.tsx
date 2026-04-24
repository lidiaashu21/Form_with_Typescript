type Props = {
  value: number;
  onChange: (v: number) => void;
};
export function NumberField({ value, onChange }: Props) {
  return (
    <input
      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      value={value}
      onChange={(e) => {
        const val = e.target.value;
        if (val === "") {
          onChange("");
          return;
        }
        const parase = Number(val);
        if (!isNaN(parase)) {
          onChange(parase);
        }
      }}
    />
  );
}
