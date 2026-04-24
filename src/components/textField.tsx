type Props = {
  value: string;
  onChange: (v: string) => void;
};
export function TextField({ value, onChange }: Props) {
  return (
    <input
      className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
