// gives the value from [object object] / [Array object]
const getType = (val) => {
  return Object.prototype.toString.call(val).slice(8, -1).toLowerCase();
};

const isPlainObject = (val) => getType(val) === 'object';

const isDate = (val) => getType(val) === 'date' && !Number.isNaN(val.getTime());

function areSetsEqual(setA, setB) {
  if (setA.size !== setB.size) return false;
  for (const item of setA) {
    if (!setB.has(item)) return false;
  }
  return true;
}

function areArrayEqual(arr1, arr2) {
  if (arr1.length !== arr2.length) return false;

  // ✅ Fix 1: Call isDeepEqual recursively instead of !==
  for (let i = 0; i < arr1.length; i++) {
    if (!isDeepEqual(arr1[i], arr2[i])) {
      return false;
    }
  }
  return true;
}

function isDeepEqual(obj1, obj2) {
  // 1. Strict equality (handles identical primitives and same references)
  if (obj1 === obj2) return true;

  // ✅ Fix 2: Handle NaN
  if (Number.isNaN(obj1) && Number.isNaN(obj2)) return true;

  // ✅ Fix 3: Reject null or non-objects early (prevents 1 === 2 returning true and null crashes)
  if (obj1 === null || typeof obj1 !== 'object' || obj2 === null || typeof obj2 !== 'object') {
    return false;
  }

  // ✅ Fix 4: Ensure exact same built-in type (prevents Set vs Map false positives)
  const type1 = getType(obj1);
  const type2 = getType(obj2);
  if (type1 !== type2) return false;

  // 2. Type-specific checks
  if (type1 === 'array') {
    return areArrayEqual(obj1, obj2);
  }

  if (type1 === 'date') {
    return isDate(obj1) && isDate(obj2) && obj1.getTime() === obj2.getTime();
  }

  if (type1 === 'set') {
    return areSetsEqual(obj1, obj2);
  }

  if (isPlainObject(obj1)) {
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) return false;

    // ✅ Fix 5: Iterate over Object.keys (own properties) and verify Object.hasOwn
    for (const key of keys1) {
      if (!Object.hasOwn(obj2, key) || !isDeepEqual(obj1[key], obj2[key])) {
        return false;
      }
    }
    return true;
  }

  return false;
}

// --- Test Cases ---
const profileA = { name: "Vasanth", roles: ["admin", "mentor"], meta: { id: 1 } };
const profileB = { name: "Vasanth", roles: ["admin", "mentor"], meta: { id: 1 } };
const profileC = { name: "Vasanth", roles: ["admin"], meta: { id: 1 } };

// console.log("Test 1 (Identical):", isDeepEqual(profileA, profileB)); // Expected: true
// console.log("Test 2 (Different Roles):", isDeepEqual(profileA, profileC)); // Expected: false
// console.log("Test 3 (Nested Change):", isDeepEqual(profileA, {...profileB, meta: { id: 2 } })); // Expected: false
// console.log("Test 4 (Primitive):", isDeepEqual(10, 10)); // Expected: true

const a  = {a:1, b:[1,[2,[3,{c:4}]]], c:4} 
const b  = {a:1, b:[1,[2,[3,{c:4}]]], c:4}

/* Solution fails at nested struture test case */

/****** SoLution  **********/

/* Simple  */
function deepEqual(a, b) {
  // 1. Strict equality (handles same references and identical primitives)
  if (a === b) return true;

  // 2. Handle NaN (since NaN !== NaN)
  if (Number.isNaN(a) && Number.isNaN(b)) return true;

  // 3. Reject if either is null or not an object
  if (a === null || typeof a !== 'object' || b === null || typeof b !== 'object') {
    return false;
  }

  // 4. Handle Arrays vs. Plain Objects mismatch
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  // 5. Compare key counts
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  // 6. Recursively check each key and value
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key) || !deepEqual(a[key], b[key])) {
      return false;
    }
  }

  return true;
}


/* handles Map, Set, Dates, Regex */

function deepEqual2(a, b, seen = new WeakMap()) {
  // 1. Strict equality & NaN check (Object.is handles NaN === NaN as true)
  if (Object.is(a, b)) return true;

  // 2. Reject primitives or null (since Object.is already checked equality)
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
    return Object.is(a.getTime(), b.getTime()); // Object.is handles Invalid Date (NaN)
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

  // 7. Handle Set objects (for primitive values)
  if (a instanceof Set && b instanceof Set) {
    if (a.size !== b.size) return false;
    for (const val of a) {
      if (!b.has(val)) return false;
    }
    return true;
  }

  // 8. Ensure same prototype / constructor (catches Array vs Object, Date vs Object, etc.)
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) {
    return false;
  }

  // 9. Compare plain objects and arrays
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
console.log(deepEqual2(a,b))