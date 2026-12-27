import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';
import * as XLSX from 'xlsx';

/** One row of a table: column name → cell value */
export type Row = Record<string, string>;

/** Paths are relative to the project root */
const fullPath = (file: string): string => resolve(process.cwd(), file);

export function readJson<T>(file: string): T {
  return JSON.parse(readFileSync(fullPath(file), 'utf-8')) as T;
}

export function readCsv(file: string): Row[] {
  return parse(readFileSync(fullPath(file), 'utf-8'), {
    columns: true,            // first line = column names
    skip_empty_lines: true,
    trim: true,
  }) as Row[];
}

export function readExcel(file: string, sheetName?: string): Row[] {
  const workbook = XLSX.read(readFileSync(fullPath(file)), { type: 'buffer' });
  const name = sheetName ?? workbook.SheetNames[0];
  const sheet = workbook.Sheets[name];
  if (!sheet) throw new Error(`Sheet "${name}" not found in ${file}`);
  return XLSX.utils.sheet_to_json<Row>(sheet, {
    defval: '',               // empty cell → '' instead of missing
    raw: false,               // numbers come back as text, like CSV
  });
}