# JavaScript Deep Equal & Polyfill Interview Cheat Sheet

A quick, practical reference covering core concepts, edge cases, reusable polyfill helpers, and a complete `deepEqual` implementation for JavaScript interviews.

---

## 1. Core Concepts & Interview Talking Points

* **Reference vs. Value Equality:** `===` compares memory addresses for objects and arrays (`{ a: 1 } === { a: 1 }` evaluates to `false`). Deep equality recursively compares structure and nested values.
* **Why `JSON.stringify()` Fails:**
  * Fails when keys are in a different order (`{ a: 1, b: 2 }` vs. `{ b: 2, a: 1 }`).
  * Silently drops `undefined` properties, functions, and `Symbol` keys.
  * Converts `NaN` and `Infinity` into `null`, and turns `Date` objects into strings.
  * Throws a `TypeError` on circular references.
* **The `NaN` Quirk:** `NaN === NaN` evaluates to `false`. Always guard with `Number.isNaN(a) && Number.isNaN(b)` (or `Object.is(a, b)`). Never use the global `isNaN()` because `isNaN("abc")` coerces strings to `NaN` and returns `true`.
* **Safe Property Ownership (`Object.hasOwn`):**
  * Never call `obj.hasOwnProperty(key)` directly—it crashes on `Object.create(null)` and objects containing a `{ hasOwnProperty: 1 }` key.
  * Use modern ES2022 `Object.hasOwn(obj, key)` (replaces the older `Object.prototype.hasOwnProperty.call(obj, key)`).
* **The `null` Trap:** `typeof null === 'object'`. Always check `a === null || b === null` before calling `Object.keys()`.
* **Circular References:** Track visited object pairs in a `WeakMap` (`seen.set(a, b)`) before recursing to prevent `RangeError: Maximum call stack size exceeded` without causing memory leaks.

---

## 2. Universal Polyfill Building Blocks

Reuse these helper patterns across common JavaScript polyfills (`deepEqual`, `deepClone`, `flatten`, `merge`):

```javascript
// 1. Exact type detection (returns 'object', 'array', 'date', 'set', 'map', 'null', 'regexp')
const getType = (val) => Object.prototype.toString.call(val).slice(8, -1).toLowerCase();

// 2. Safe own-property check (use inside loops)
if (!Object.hasOwn(target, key)) return false;

// 3. Safe NaN check
if (Number.isNaN(a) && Number.isNaN(b)) return true;

// 4. Circular reference guard
if (seen.has(a)) return seen.get(a) === b;
seen.set(a, b);
```

---

## 3. The 6-Step `deepEqual` Mental Checklist

When writing `deepEqual(a, b, seen = new WeakMap())` in an interview, follow this order:

1. **Same reference / primitives:** `if (a === b) return true;`
2. **`NaN` check:** `if (Number.isNaN(a) && Number.isNaN(b)) return true;`
3. **Null or non-object exit:** `if (a === null || typeof a !== 'object' || b === null || typeof b !== 'object') return false;`
4. **Type / Prototype mismatch:** `if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;` *(catches `Array` vs. `Object`, `Date` vs. `Map`, etc.)*
5. **Special built-ins:** Handle `Date` (`a.getTime() === b.getTime()`), `RegExp` (`a.source === b.source && a.flags === b.flags`), `Map`, and `Set`.
6. **Keys & Recursion:** Compare `Object.keys(a).length === Object.keys(b).length`, loop `keysA`, verify `Object.hasOwn(b, key)`, and **always recurse** (`deepEqual(a[key], b[key], seen)`—including inside arrays).

---

## 4. Production-Ready `deepEqual` Reference Implementation

```javascript
function deepEqual(a, b, seen = new WeakMap()) {
  // 1. Strict equality & NaN check (Object.is handles NaN === NaN as true)
  if (Object.is(a, b)) return true;

  // 2. Reject primitives or null
  if (a === null || typeof a !== 'object' || b === null || typeof b !== 'object') {
    return false;
  }

  // 3. Handle Circular References
  if (seen.has(a)) {
    return seen.get(a) === b;
  }
  seen.set(a, b);

  // 4. Handle Date objects
  if (a instanceof Date && b instanceof Date) {
    return Object.is(a.getTime(), b.getTime());
  }

  // 5. Handle RegExp objects
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.source === b.source && a.flags === b.flags;
  }

  // 6. Handle Map objects
  if (a instanceof Map && b instanceof Map) {
    if (a.size !== b.size) return false;
    for (const [key, valA] of a) {
      if (!b.has(key) || !deepEqual(valA, b.get(key), seen)) {
        return false;
      }
    }
    return true;
  }

  // 7. Handle Set objects (primitive values)
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false;
    for (const val of a) {
      if (!b.has(val)) return false;
    }
    return true;
  }

  // 8. Ensure same prototype / constructor
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  // 9. Compare plain objects and arrays recursively
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.hasOwn(b, key) || !deepEqual(a[key], b[key], seen)) {
      return false;
    }
  }

  return true;
}
```

---

## 5. Common Interview Traps to Avoid

| Trap | Why It Fails | How to Fix |
| :--- | :--- | :--- |
| `arr1[i] !== arr2[i]` in array loops | Fails on nested arrays or objects inside arrays | Recursively call `deepEqual(arr1[i], arr2[i], seen)` |
| Using `for...in` loops | Iterates over inherited prototype properties | Loop over `Object.keys(a)` instead |
| Ending function with `return true` | Unknown or unhandled object types falsely pass | End with `return false` as a safe fallback |
| Checking `b[key] === undefined` | `{ a: undefined }` falsely matches `{}` | Use `Object.hasOwn(b, key)` |
| Using global `isNaN(val)` | Coerces non-numbers (`isNaN("abc") === true`) | Use `Number.isNaN(val)` or `Object.is(a, b)` |
