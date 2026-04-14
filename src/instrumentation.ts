// Fix for Node.js 22+ experimental localStorage that's broken without --localstorage-file flag
// This runs before any other code in the application

export async function register() {
  if (typeof window === 'undefined') {
    // We're on the server
    // Check if localStorage exists but is broken (Node.js 22+)
    if (typeof globalThis.localStorage !== 'undefined') {
      const storage: Record<string, string> = {};

      // Check if getItem is not a function (broken localStorage)
      if (typeof globalThis.localStorage.getItem !== 'function') {
        // Polyfill with a working in-memory implementation
        const localStoragePolyfill = {
          getItem: (key: string) => storage[key] ?? null,
          setItem: (key: string, value: string) => { storage[key] = String(value); },
          removeItem: (key: string) => { delete storage[key]; },
          clear: () => { Object.keys(storage).forEach(key => delete storage[key]); },
          key: (index: number) => Object.keys(storage)[index] ?? null,
          get length() { return Object.keys(storage).length; },
        };

        // Replace the broken localStorage
        (globalThis as Record<string, unknown>).localStorage = localStoragePolyfill;
      }
    }
  }
}
