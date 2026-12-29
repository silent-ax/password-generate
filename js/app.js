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

  function generatePassword(passwordLength, characters) {
    const randomValues = new Uint32Array(1);
    const max = 0x100000000;
    const limit = max - (max % characters.length);

    let password = "";

    for (let i = 0; i < passwordLength; i++) {
      let randomNumber = 0;

      do {
        crypto.getRandomValues(randomValues);

        randomNumber = randomValues[0];
      } while (randomNumber >= limit);

      const index = randomValues[0] % characters.length;

      password += characters[index];
    }

    return password;
  }

  function generateCharacters(
    uppercaseConfirmed,
    lowercaseConfirmed,
    numbersConfirmed,
    symbolsConfirmed,
  ) {
    const letters = "abcdefghijklmnopqrstuvwxyz";

    const lettersUppercase = uppercaseConfirmed ? letters.toUpperCase() : "";
    const lettersLowercase = lowercaseConfirmed ? letters.toLowerCase() : "";
    const numbers = numbersConfirmed ? "0123456789" : "";
    const symbols = symbolsConfirmed ? "!@#$%^&*()-_=+[]{}|;:,.<>?" : "";

    return `${lettersUppercase}${lettersLowercase}${numbers}${symbols}`;
  }

  function updatePasswordOutput(passwordOutput, password) {
    passwordOutput.value = password;
  }

  function submitEventHandler(event) {
    event.preventDefault();

    const passwordLength = Number(generatorForm["length"].value);
    const uppercaseConfirmed = generatorForm["uppercase"].checked;
    const lowercaseConfirmed = generatorForm["lowercase"].checked;
    const numbersConfirmed = generatorForm["numbers"].checked;
    const symbolsConfirmed = generatorForm["symbols"].checked;

    if (
      (!uppercaseConfirmed &&
        !lowercaseConfirmed &&
        !numbersConfirmed &&
        !symbolsConfirmed) ||
      !Number.isInteger(passwordLength) ||
      passwordLength < 8 ||
      passwordLength > 64
    ) {
      alert(
        "Se necesita seleccionar al menos un tipo de caracter para generar la contraseña",
      );

      return;
    }

    const characters = generateCharacters(
      uppercaseConfirmed,
      lowercaseConfirmed,
      numbersConfirmed,
      symbolsConfirmed,
    );

    const password = generatePassword(passwordLength, characters);

    updatePasswordOutput(passwordOutput, password);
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

  generatorForm.addEventListener("submit", submitEventHandler);
  copyButton.addEventListener("click", copyPassword);

  loadInitialGeneratorLengthValue(generatorLength, generatorLengthValue);
}
