'use strict';

function makeArray(firstArray, secondArray, maxLength) {
  const combinedArray = firstArray.concat(secondArray);
  return combinedArray.slice(0, maxLength);
}

console.log('Task 2:');
OutputHelper.printResult('task-2-output', makeArray(["Mango", "Poly"], ["Ajax", "Chelsea"], 3));
OutputHelper.printResult('task-2-output', makeArray(["Mango", "Poly", "Houston"], ["Ajax", "Chelsea"], 4));
OutputHelper.printResult('task-2-output', makeArray(["Mango"], ["Ajax", "Chelsea", "Poly", "Houston"], 3));
OutputHelper.printResult('task-2-output', makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 2));
OutputHelper.printResult('task-2-output', makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 4));
OutputHelper.printResult('task-2-output', makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus", "Venus"], 0));
console.log('===================================');
