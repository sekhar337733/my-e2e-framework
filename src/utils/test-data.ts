import { readJson, readCsv, readExcel, Row } from './data-reader';
import type { Booking } from '../api/BookingApi';

// ---------- Employee data (OrangeHRM) ----------

export interface EmployeeData {
  name: string;          // test name shown in the report
  firstName: string;
  lastName: string;
  errors?: number;       // only for negative cases
}

export interface EmployeeSets {
  positive: EmployeeData[];
  negative: EmployeeData[];
}

/** 9-digit unique ID (OrangeHRM allows max 10 characters) */
export function uniqueId(): string {
  const time = `${Date.now() % 100_000_000}`.padStart(8, '0');
  const random = Math.floor(Math.random() * 10);
  return `${time}${random}`;
}

/** Turn one CSV/Excel row into EmployeeData */
function toEmployee(row: Row): EmployeeData {
  return {
    name: row.name,
    firstName: row.firstName ?? '',
    lastName: row.lastName ?? '',
    errors: row.errors ? Number(row.errors) : undefined,   // "1" → 1
  };
}

/** Split a flat table into positive and negative sets by the "type" column */
function splitByType(rows: Row[]): EmployeeSets {
  return {
    positive: rows.filter(r => r.type === 'positive').map(toEmployee),
    negative: rows.filter(r => r.type === 'negative').map(toEmployee),
  };
}

/** Load employee test data from the chosen source */
export function loadEmployees(source: string = 'json'): EmployeeSets {
  switch (source) {
    case 'json':  return readJson<EmployeeSets>('test-data/employees.json');
    case 'csv':   return splitByType(readCsv('test-data/employees.csv'));
    case 'excel': return splitByType(readExcel('test-data/employees.xlsx', 'employees'));
    default:      throw new Error(`Unknown DATA_SOURCE "${source}". Use json, csv or excel.`);
  }
}

// ---------- Booking data (Restful-Booker API) ----------

/** A valid booking; pass only the fields you want to change */
export function newBooking(overrides: Partial<Booking> = {}): Booking {
  return {
    firstname: 'Ravi',
    lastname: `Kumar${uniqueId()}`,
    totalprice: 150,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-15' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}