# Assignment Solution

This project provides a function to process a mapping of dates to integer values, grouping them by weekday, summing values for each weekday, and linearly interpolating missing weekdays.

## Features

- **Groups values by weekday** (Monday to Sunday)
- **Sums multiple values** for the same weekday
- **Interpolates missing weekdays** using linear interpolation and `Math.floor`
- **Tested with Jest**

## Usage

1. **Install dependencies** (if needed):
    ```
    npm install
    ```

2. **Run tests**:
    ```
    npx jest __test__/test.js
    
    or

    npx jest
    ```

3. **Use in your code**:
    ```javascript
    const { solution } = require('./src/solution.js');

    const input = {
      '2020-01-01': 4,
      '2020-01-02': 4,
      // ...
    };

    const result = solution(input);
    console.log(result);
    ```

## File Structure

- `src/solution.js` - Main function implementation
- `__test__/test.js` - Jest test cases

## Example

Input:
```js
{
  '2020-01-01': 6,
  '2020-01-04': 12,
  '2020-01-05': 14,
  '2020-01-06': 2,
  '2020-01-07': 4
}
```

Output:
```js
{
  Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14
}
```

##