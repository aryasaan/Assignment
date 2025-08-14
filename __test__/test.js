
const { solution } = require('../src/solution.js');

test('example 1: all weekdays present -> sums grouped correctly', () => {
  const input = {
    '2020-01-01': 4,
    '2020-01-02': 4,
    '2020-01-03': 6,
    '2020-01-04': 8,
    '2020-01-05': 2,
    '2020-01-06': -6,
    '2020-01-07': 2,
    '2020-01-08': -2
  };
  expect(solution(input)).toEqual({
    Mon: -6, Tue: 2, Wed: 2, Thu: 4, Fri: 6, Sat: 8, Sun: 2
  });
});

test('example 2: missing Thu & Fri -> interpolate between Wed and Sat', () => {
  const input = {
    '2020-01-01': 6,  
    '2020-01-04': 12, 
    '2020-01-05': 14, 
    '2020-01-06': 2,  
    '2020-01-07': 4   
  };
  expect(solution(input)).toEqual({
    Mon: 2, Tue: 4, Wed: 6, Thu: 8, Fri: 10, Sat: 12, Sun: 14
  });
});

test('handles multiple dates per weekday (sums)', () => {
  const input = {
    '2020-01-06': 3,  
    '2020-01-13': 7,  
    '2020-01-07': 1,  
    '2020-01-14': 4,  
    '2020-01-08': -2, 
    '2020-01-10': 5,  
    '2020-01-12': 9   
  };
  expect(solution(input)).toEqual({
    Mon: 10, Tue: 5, Wed: -2, Thu: 1, Fri: 5, Sat: 7, Sun: 9
  });
});

test('linear interpolation uses Math.floor for non-integer steps', () => {
  const input = {
    '2020-01-06': 1,   
    '2020-01-07': 2,   
    '2020-01-08': 3,   
    '2020-01-12': 10   
    
  };
  const out = solution(input);
  expect(out).toEqual({
    Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 6, Sat: 8, Sun: 10
  });
});
