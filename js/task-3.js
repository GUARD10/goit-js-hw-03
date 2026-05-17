'use strict';

const firstTestArray = [1, 2, 3, 4, 5];
const secondTestArray = [12, 24, 8, 41, 76];

function filterArray(numbers, value) {
  return numbers.filter(num => num > value);
}

console.log('Task 3:');
OutputHelper.printResult('task-3-output', filterArray(firstTestArray, 3));
OutputHelper.printResult('task-3-output', filterArray(firstTestArray, 4));
OutputHelper.printResult('task-3-output', filterArray(firstTestArray, 5));
OutputHelper.printResult('task-3-output', filterArray(secondTestArray, 38));
OutputHelper.printResult('task-3-output', filterArray(secondTestArray, 20));