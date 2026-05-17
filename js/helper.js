'use strict';

class OutputHelper {
  static printResult(outputId, value) {
    console.log(value);

    const formattedValue =
      Array.isArray(value) && value.length === 0 ? "[]" : value;

    const output = document.querySelector(`#${outputId}`);

    if (output) {
      output.textContent += `${formattedValue}\n`;
    }
  }
}
