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
    generatorLengthValue.value = generatorLength.value;
  }

  generatorLength.addEventListener("input", () => {
    loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
  });

  loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
}
