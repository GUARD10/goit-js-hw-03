'use strict';

function slugify(title) {
  return title.toLowerCase().trim().replace(/\s+/g, '-');
}

console.log('Task 1:');
OutputHelper.printResult('task-1-output', slugify("Arrays for begginers"));
OutputHelper.printResult('task-1-output', slugify("English for developer"));
OutputHelper.printResult('task-1-output', slugify("Ten secrets of JavaScript"));
OutputHelper.printResult('task-1-output', slugify("How to become a JUNIOR developer in TWO WEEKS"));
console.log('===================================');
