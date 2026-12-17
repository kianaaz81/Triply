export function getStorageItem<T>(
  key: string,
  initialValue: T
): T {
  try {
    const item = localStorage.getItem(key);

    if (!item) {
      return initialValue;
    }

    return JSON.parse(item) as T;
  } catch (error) {
    console.error("Error reading localStorage:", error);

    return initialValue;
  }
}

export function setStorageItem<T>(
  key: string,
  value: T
): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
}