export interface EmployeeData {
  name: string;
  firstName: string;
  lastName: string;
  errors?: number;
}

/** 9-digit unique ID (OrangeHRM allows max 10 characters) */
export function uniqueId(): string {
  const time = `${Date.now() % 100_000_000}`.padStart(8, '0');
  const random = Math.floor(Math.random() * 10);
  return `${time}${random}`;
}