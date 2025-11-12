import { useEffect } from "react";

export function useLocalStorage<T>(
  key: string,
  value: T,
  onLoad?: (saved: T) => void
) {
  // Load saved data on mount
  useEffect(() => {
    const json = localStorage.getItem(key);
    if (json) {
      const saved = JSON.parse(json);
      onLoad?.(saved);
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
}
