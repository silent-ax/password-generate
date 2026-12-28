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

  const passwordOutput = document.querySelector(
    'input[data-js="password-output"]',
  );

  const copyButton = document.querySelector('button[data-js="copy-password"]');

  function loadInitialGeneratorLengthValue(
    generatorLength,
    generatorLengthValue,
  ) {
    generatorLengthValue.value = generatorLength.value;
  }

  async function copyPassword() {
    const password = passwordOutput.value;

    if (!password) {
      alert("No hay una contraseña para copiar.");
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      alert("Contraseña copiada correctamente.");
    } catch (error) {
      console.error("Error al copiar:", error);
      alert("No se pudo copiar la contraseña.");
    }
  }

  generatorLength.addEventListener("input", () => {
    loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
  });

  copyButton.addEventListener("click", copyPassword);

  loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
}
