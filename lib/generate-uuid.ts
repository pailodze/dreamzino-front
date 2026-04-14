export function generateUUID() {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);

  array[8] &= 0b00111111;
  array[8] |= 0b10000000;

  array[6] &= 0b00001111;
  array[6] |= 0b01000000;

  const pattern = "XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX";
  let idx = 0;

  return pattern.replace(
    /XX/g,
    () => array[idx++].toString(16).padStart(2, "0"),
  );
}
