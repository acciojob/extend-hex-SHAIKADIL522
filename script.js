const extendHex = (shortHex) => {
    const hex = shortHex.replace("#", "");
  const full = hex
    .split("")
    .map((c) => c + c)
    .join("");
  const result = "#" + full;
  return /[A-Z]/.test(hex) ? result.toUpperCase() : result;
};

// Do not change the code below.
const shortHex = prompt("Enter Short Hex.");
alert(extendHex(shortHex));
