// Recursive
function deepFlatten(arr) {
  const result = [];

  for (const item of arr) {
    if (Array.isArray(item)) {
      result.push(...deepFlatten(item));
    } else {
      result.push(item);
    }
  }

  return result;
}

// Recursive with depth

function flattenArray(arr, depth = 1) {
  if (depth <= 0) return arr.slice();

  const result = [];

  for (let i = 0; i < arr.length; i++) {
    // Skip empty slots in sparse arrays (e.g., [1, , 3])
    if (!(i in arr)) continue;

    const item = arr[i];
    if (Array.isArray(item) && depth > 0) {
      result.push(...flattenArray(item, depth - 1));
    } else {
      result.push(item);
    }
  }

  return result;
}


// Iteravtive

function iterativeFlatten(arr) {
  const stack = [...arr];
  const result = [];

  while (stack.length > 0) {
    const next = stack.pop();
    if (Array.isArray(next)) {
      stack.push(...next);
    } else {
      result.push(next);
    }
  }

  return result.reverse();
}

// flatten object 

function flattenObject(obj, parentKey = '', result = {}) {
  for (const key of Object.keys(obj)) {
    const newKey = parentKey ? `${parentKey}.${key}` : key;
    const value = obj[key];

    const isPlainObject =
      typeof value === 'object' &&
      value !== null &&
      !(value instanceof Date) &&
      !(value instanceof RegExp) &&
      !(value instanceof Map) &&
      !(value instanceof Set);

    if (isPlainObject && Object.keys(value).length > 0) {
      flattenObject(value, newKey, result);
    } else {
      result[newKey] = value;
    }
  }

  return result;
}


// --- 1. Depth-Limited Array Tests ---
const nestedArr = [1, [2, [3, [4]]]];

console.assert(
  JSON.stringify(flattenArray(nestedArr, 0)) === JSON.stringify([1, [2, [3, [4]]]]),
  'Depth 0 failed'
);
console.assert(
  JSON.stringify(flattenArray(nestedArr, 1)) === JSON.stringify([1, 2, [3, [4]]]),
  'Depth 1 failed'
);
console.assert(
  JSON.stringify(flattenArray(nestedArr, 2)) === JSON.stringify([1, 2, 3, [4]]),
  'Depth 2 failed'
);
console.assert(
  JSON.stringify(flattenArray(nestedArr, Infinity)) === JSON.stringify([1, 2, 3, 4]),
  'Infinity depth failed'
);

// Sparse array edge case
const sparse = [1, , [2, , 3]];
console.assert(
  JSON.stringify(flattenArray(sparse, 1)) === JSON.stringify([1, 2, 3]),
  'Sparse array failed'
);

// --- 2. Flatten Object Tests ---
const sampleObj = {
  id: 101,
  user: {
    name: 'Aarav',
    roles: ['admin', 'editor'],
    meta: {
      active: true,
      lastLogin: new Date('2026-01-01T00:00:00Z'),
      deletedAt: null,
    },
  },
  emptyObj: {},
};

const flatObj = flattenObject(sampleObj);

console.assert(flatObj['id'] === 101, 'Primitive key failed');
console.assert(flatObj['user.name'] === 'Aarav', 'Nested string failed');
console.assert(flatObj['user.roles.0'] === 'admin', 'Nested array index 0 failed');
console.assert(flatObj['user.roles.1'] === 'editor', 'Nested array index 1 failed');
console.assert(flatObj['user.meta.active'] === true, 'Deep boolean failed');
console.assert(flatObj['user.meta.lastLogin'] instanceof Date, 'Date preservation failed');
console.assert(flatObj['user.meta.deletedAt'] === null, 'Null preservation failed');
console.assert(JSON.stringify(flatObj['emptyObj']) === '{}', 'Empty object preservation failed');

