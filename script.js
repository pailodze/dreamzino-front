// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs");
// eslint-disable-next-line @typescript-eslint/no-require-imports
const emojiRegex = require("emoji-regex");

function replaceUnicodeWithEmoji(obj) {
  if (typeof obj === "string") {
    // Replace Unicode escape sequences with the actual emoji
    return obj
      .replace(/\\u([\dA-F]{4})/gi, (_, hex) =>
        String.fromCharCode(parseInt(hex, 16)),
      )
      .replace(emojiRegex(), (match) => match); // Ensure proper emoji rendering
  }
  if (Array.isArray(obj)) {
    return obj.map(replaceUnicodeWithEmoji);
  }
  if (typeof obj === "object" && obj !== null) {
    const newObj = {};
    for (const [key, value] of Object.entries(obj)) {
      const newKey = replaceUnicodeWithEmoji(key);
      newObj[newKey] = replaceUnicodeWithEmoji(value);
    }
    return newObj;
  }
  return obj;
}

// Usage: node replace-emoji.js input.json output.json
const [inputFile, outputFile] = process.argv.slice(2);

try {
  const jsonData = fs.readFileSync(inputFile, "utf8");
  const parsedJson = JSON.parse(jsonData);
  const processedJson = replaceUnicodeWithEmoji(parsedJson);
  fs.writeFileSync(outputFile, JSON.stringify(processedJson, null, 2), "utf8");
} catch (error) {
  console.error("Error processing file:", error.message);
}