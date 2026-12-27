export function cleanReg(value: string): string {
  return value.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function isValidReg(clean: string): boolean {
  return clean.length >= 2 && clean.length <= 8 && /[0-9]/.test(clean);
}
