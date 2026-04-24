export type ValidationRole = {
  validate: (value: unknown) => boolean | Promise<boolean>;
  message: string;
};
export async function validateField(value: unknown, rules: ValidationRole[]) {
  for (const rule of rules) {
    const ok = await rule.validate(value);
    if (!ok) return rule.message;
  }
  return null;
}
