# OrangeHRM PIM Employee List Search Test Plan

## Application Overview

Read-only functional test plan for the OrangeHRM PIM > Employee List search form. Begin each scenario with the authenticated session established by tests/seed.spec.ts. Use only search/filter interactions; do not add, edit, or delete employees. Results and available employee data may change on the shared public demo site, so use records already present in the list and verify against the visible table rather than assuming fixed employee identities. Many demo rows have empty Employee Id or Employment Status cells, so always pick a row where the needed value is not empty. When a search finds nothing, OrangeHRM shows the text "No Records Found".

## Test Scenarios

### 1. PIM Employee List Search

**Seed:** `tests/seed.spec.ts`

#### 1.1. Find an existing employee by Employee Id

**File:** `tests/pim-employee-search/employee-id-search.spec.ts`

**Steps:**
  1. Open PIM > Employee List. Do not navigate to Add Employee or any edit action.
    - expect: The Employee List search form and results table are visible.
  2. From the currently displayed results, note the Employee Id and name of one row whose Employee Id is not empty.
    - expect: At least one row with a non-empty Employee Id is available; use only its visible data.
  3. Enter the noted value in Employee Id and click Search.
    - expect: The result table contains a row with the noted Employee Id and employee name.
    - expect: Every returned Employee Id contains the searched value (the search may match partially).

#### 1.2. Show no results for a nonexistent Employee Id

**File:** `tests/pim-employee-search/employee-id-no-match.spec.ts`

**Steps:**
  1. Open PIM > Employee List and enter a deliberately nonexistent ID such as 999999999 in Employee Id.
    - expect: The Employee Id field contains 999999999.
  2. Click Search.
    - expect: The result table shows no employee rows.
    - expect: The text "No Records Found" is displayed.

#### 1.3. Search by an existing employee name using autocomplete

**File:** `tests/pim-employee-search/employee-name-autocomplete.spec.ts`

**Steps:**
  1. Open PIM > Employee List and identify an existing employee in the visible results; note the employee's displayed first name.
    - expect: An existing employee is available to use as the search target.
  2. Type the first name into Employee Name and wait for autocomplete suggestions.
    - expect: Suggestions appear for the typed name.
  3. Choose the first suggestion that contains the noted first name, then click Search.
    - expect: The Employee Name field shows the selected suggestion.
    - expect: The result table has at least one row, and every row contains the noted first name.

#### 1.4. Handle an Employee Name with no autocomplete match

**File:** `tests/pim-employee-search/employee-name-no-suggestion.spec.ts`

**Steps:**
  1. Open PIM > Employee List and type a distinctive nonexistent value, for example NoSuchEmployee847291, in Employee Name.
    - expect: No autocomplete suggestion containing the typed value is displayed.
  2. Click Search without selecting a suggestion.
    - expect: An "Invalid" validation message is shown under the Employee Name field.
    - expect: The page remains usable and no employee data is changed.

#### 1.5. Filter employees by a status represented in the results

**File:** `tests/pim-employee-search/employment-status-filter.spec.ts`

**Steps:**
  1. Open PIM > Employee List and note the Employment Status of a row where the Employment Status cell is not empty.
    - expect: The noted status is an available option in the Employment Status filter.
  2. Select that status and click Search.
    - expect: The search completes and returns one or more employees.
    - expect: Every returned row's Employment Status matches the selected filter value.

#### 1.6. Return no results when Employment Status is combined with a nonexistent ID

**File:** `tests/pim-employee-search/employment-status-no-match.spec.ts`

**Steps:**
  1. Open PIM > Employee List, select a valid option in Employment Status, and enter a deliberately nonexistent Employee Id such as 999999999.
    - expect: Both search criteria are selected or entered.
  2. Click Search.
    - expect: The result table shows no employee rows.
    - expect: The text "No Records Found" is displayed.

#### 1.7. Search using the Current Employees Only Include filter

**File:** `tests/pim-employee-search/include-current-employees.spec.ts`

**Steps:**
  1. Open PIM > Employee List and select Current Employees Only in Include.
    - expect: The Include field displays Current Employees Only.
  2. Click Search.
    - expect: The search completes and at least one employee row is returned.

#### 1.8. Search using the Current and Past Employees Include filter

**File:** `tests/pim-employee-search/include-current-and-past.spec.ts`

**Steps:**
  1. Open PIM > Employee List and note the number of records shown for the default search (Current Employees Only).
    - expect: The records count is visible.
  2. Select Current and Past Employees in Include and click Search.
    - expect: The Include field displays Current and Past Employees.
    - expect: The number of records is the same as or higher than the noted number.

#### 1.9. Search using the Past Employees Only Include filter

**File:** `tests/pim-employee-search/include-past-only.spec.ts`

**Steps:**
  1. Open PIM > Employee List and select Past Employees Only in Include.
    - expect: The Include field displays Past Employees Only.
  2. Click Search.
    - expect: The search completes: either employee rows are shown, or the text "No Records Found" is displayed.

#### 1.10. Reset Employee List search criteria and results

**File:** `tests/pim-employee-search/reset-search.spec.ts`

**Steps:**
  1. Open PIM > Employee List. Enter 999999999 in Employee Id, select an Employment Status, select Past Employees Only in Include, and click Search.
    - expect: The text "No Records Found" is displayed and the form keeps the entered values.
  2. Click Reset.
    - expect: Employee Id and Employee Name are empty.
    - expect: Employment Status shows "-- Select --".
    - expect: Include shows "Current Employees Only".
    - expect: Employee rows are displayed again (the default list).
