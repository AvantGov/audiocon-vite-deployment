export default function getNestedValue(obj, path, defaultValue = undefined) {
    // Support both "a.b.c" strings and ["a", "b", "c"] arrays
    const keys = Array.isArray(path) ? path : path.split('.');

    const result = keys.reduce((current, key) => current?.[key], obj);

    return result !== undefined ? result : defaultValue;
}