"use strict";

document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
  const generatorForm = document.querySelector(
    'form[data-js="generator-form"]',
  );

  const generatorLength = generatorForm.elements.namedItem("length");

  const generatorLengthValue = document.querySelector(
    'output[data-js="generator-length-value"]',
  );

  function loadInitialGeneratorLengthValue(
    generatorLength,
    generatorLengthValue,
  ) {
    generatorLength.value = 16;
    generatorLengthValue.value = generatorLength.value;
  }

  generatorLength.addEventListener("input", (e) => {
    const lengthValue = e.target.value;

    generatorLengthValue.value = lengthValue;
    generatorLengthValue.textContent = lengthValue;
  });

  loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
}
