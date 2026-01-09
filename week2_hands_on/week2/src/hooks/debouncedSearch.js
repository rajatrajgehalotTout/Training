export function debouncedSearch(searchFunction, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      searchFunction.apply(this, args);
    }, delay);
  };
}
