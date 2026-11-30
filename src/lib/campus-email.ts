const campusEmailPattern = /^[^\s@]+@[^\s@]+\.(?:edu|ac\.in)$/i;

export function isCampusEmail(value: string): boolean {
  return campusEmailPattern.test(value.trim());
}
