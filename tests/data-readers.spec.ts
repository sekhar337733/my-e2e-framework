import { test, expect } from '@playwright/test';
import { loadEmployees } from '../src/utils/test-data';

test.describe('Test data readers', () => {

  test('CSV gives the same data as JSON @data', () => {
    expect(loadEmployees('csv')).toEqual(loadEmployees('json'));
  });

  test('Excel gives the same data as JSON @data', () => {
    expect(loadEmployees('excel')).toEqual(loadEmployees('json'));
  });

  test('unknown source gives a clear error @data', () => {
    expect(() => loadEmployees('xml')).toThrow('Unknown DATA_SOURCE');
  });
});