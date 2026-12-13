export function loadFromStorage(key, fallbackValue) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) {
      return fallbackValue
    }
    return JSON.parse(raw)
  } catch (error) {
    console.error(`Nie udało się odczytać klucza "${key}" z localStorage:`, error)
    return fallbackValue
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.error(`Nie udało się zapisać klucza "${key}" w localStorage:`, error)
  }
}