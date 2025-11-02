//TODO ata holo Array.from akta faka Array return kore amra saile .fill(2) er modde value dite pari kintu fill kono index return korena jar karone amra akane index pabona index paite hole map korte hobe

// Example  => ======
const arr = Array(5)
  .fill()
  .map((_, i) => `index ${i}`);
// console.log(arr);

const emtyArray = (a) =>
  Array.from({ length: a }, (_, i) => `value ${_}index ${i}`);

// console.log(emtyArray(10))

// akane range niye kaj kora hosse

const range = (start, stop, step = 1) =>
  Array.from({ length: Math.ceil((stop - start) / step) }, (_, i) => start + i * step);

console.log(range(0, 10, 2));
