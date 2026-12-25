# JavaScript Interview Notes: `call()`, `apply()`, and `bind()`

These notes summarize what we covered: behavior, `this`, practical use cases, educational polyfills, and interview-relevant edge cases.

---

## 1. Core differences

All three methods let you provide the `this` value used when invoking a function.

| Method | Arguments | Execution |
|---|---|---|
| `call()` | Individually | Immediately |
| `apply()` | Array or array-like object | Immediately |
| `bind()` | Individually; can pre-fill arguments | Returns a function for later |

```js
function greet(city, country) {
    console.log(`${this.name} is from ${city}, ${country}`);
}

const user = { name: "Alex" };

greet.call(user, "Mumbai", "India");
greet.apply(user, ["Mumbai", "India"]);

const boundGreet = greet.bind(user, "Mumbai");
boundGreet("India");
```

Quick memory aid:

- `call`: invoke now; arguments separately.
- `apply`: invoke now; arguments in an array-like object.
- `bind`: return a new function; invoke it later.

---

## 2. How `this` works

For an ordinary function, `this` is generally determined by how the function is called.

```js
function greet() {
    console.log(this.name);
}

const user = { name: "Alex" };
user.greet = greet;
user.greet(); // "Alex"
```

The object before the dot supplies `this` in this method call. `call`, `apply`, and `bind` let you specify the `this` value explicitly.

### Arrow functions

Arrow functions do not have their own `this`; they inherit it lexically from the surrounding scope. `call`, `apply`, and `bind` cannot replace an arrow function's lexical `this`.

---

## 3. Strict mode versus non-strict mode

For ordinary functions, strictness affects how the supplied `this` value is treated.

| Supplied `this` | Non-strict function | Strict function |
|---|---|---|
| `null` | Global object | `null` |
| `undefined` | Global object | `undefined` |
| Primitive `5` | Boxed Number object | Primitive `5` |
| Primitive `"hello"` | Boxed String object | Primitive `"hello"` |
| Object | Same object | Same object |

```js
function regular() {
    console.log(this);
}

function strict() {
    "use strict";
    console.log(this);
}

Reflect.apply(regular, null, []); // global object
Reflect.apply(strict, null, []);  // null

Reflect.apply(regular, 5, []); // boxed Number object
Reflect.apply(strict, 5, []);  // primitive 5
```

Key points:

- Non-strict ordinary functions convert `null` and `undefined` to the global object.
- Non-strict ordinary functions box primitive `this` values.
- Strict ordinary functions preserve the exact supplied `this` value.
- `typeof null === "object"` is a historical JavaScript quirk.

The same `this` conversion rules apply when invoking a function through `call`, `apply`, or `Reflect.apply`.

---

## 4. Understanding `call()` internally

```js
function greet() {
    console.log(this.name);
}

const user = { name: "Alex" };
greet.call(user);
```

Conceptually, `call()` invokes `greet` with `user` as its `this` value.

### Educational temporary-property technique

A common teaching technique is to temporarily add the function to the context object and invoke it as a method:

```js
Function.prototype.myCall = function (context, ...args) {
    context = Object(context);
    const sym = Symbol();

    try {
        context[sym] = this;
        return context[sym](...args);
    } finally {
        delete context[sym];
    }
};
```

How it works:

1. In `greet.myCall(user)`, `this` inside `myCall` refers to `greet`.
2. The function is temporarily stored on `user`.
3. It is invoked as `user[sym](...args)`.
4. The object before the dot (`user`) becomes `this` inside the invoked function.
5. The temporary property is deleted in `finally`.

### Why `Symbol()`?

A normal temporary property such as `context.fn` could collide with an existing property. A newly created Symbol is unique, greatly reducing accidental name collisions.

### Why `try...finally`?

The `finally` block runs even if the invoked function throws, so the temporary property is cleaned up. The error is not swallowed; it propagates to the caller.

### Limitations

This is an educational approximation, not a complete native `call()` implementation:

- It temporarily modifies the context object.
- Frozen or non-extensible objects may reject the temporary property assignment.
- It does not preserve strict-mode behavior for `null`, `undefined`, and primitive contexts because the target is invoked as a method of an object.

---

## 5. `Reflect.apply()`

Syntax:

```js
Reflect.apply(targetFunction, thisArgument, argumentsList);
```

It invokes the target function with the supplied `thisArgument` and an array-like argument list.

```js
function greet(city) {
    console.log(this.name, city);
}

const user = { name: "Alex" };
Reflect.apply(greet, user, ["Mumbai"]); // "Alex Mumbai"
```

### `context.fn()` versus `Reflect.apply()`

```js
context.fn(...args);
```

This is a method call. The object before the dot determines `this`.

```js
Reflect.apply(fn, context, args);
```

This passes `context` as the function's `this` argument. The target function's strictness determines whether JavaScript preserves or converts that value.

`Reflect.apply()` itself does not replace `null` with the global object or box primitives. The target function's strictness determines that behavior.

---

## 6. Practical `myCall()` using `Reflect.apply()`

```js
Object.defineProperty(Function.prototype, "myCall", {
    configurable: true,
    writable: true,
    enumerable: false,

    value: function (context, ...args) {
        if (typeof this !== "function") {
            throw new TypeError("myCall must be called on a function");
        }

        return Reflect.apply(this, context, args);
    }
});
```

Why this version is useful:

- It does not temporarily modify the context object.
- It preserves strict and non-strict `this` behavior.
- It forwards the arguments as a list.
- It returns the target function's result.
- Errors from the target function propagate naturally.

`Object.defineProperty()` makes the added prototype method non-enumerable.

**Qualification:** This is a practical wrapper around native `Reflect.apply()`, not a standalone implementation for environments that lack `Reflect.apply()`.

---

## 7. Understanding `apply()`

`apply()` behaves like `call()`, except arguments are supplied as an array or array-like object.

```js
function add(a, b) {
    return this.value + a + b;
}

const obj = { value: 10 };
add.apply(obj, [20, 30]); // 60
```

### Array-like objects

An array-like object has indexed properties and a `length` property. It does not have to be an actual array or be iterable.

```js
const args = {
    0: "Mumbai",
    1: "India",
    length: 2
};

function introduce(city, country) {
    console.log(`${this.name} lives in ${city}, ${country}`);
}

introduce.apply({ name: "Alex" }, args);
// "Alex lives in Mumbai, India"
```

### Array-like versus iterable

- An array is both array-like and iterable.
- A plain object with numeric indexes and `length` can be array-like without being iterable.
- Spread syntax (`...`) requires an iterable.
- `apply()` and `Reflect.apply()` accept array-like argument lists.

### `null` and `undefined` argument lists

Native `apply()` treats a `null` or `undefined` argument list as an empty list:

```js
function greet() {
    return "Hello";
}

greet.apply(null, null);      // "Hello"
greet.apply(null, undefined); // "Hello"
```

Direct `Reflect.apply()` requires its third argument to be an object, so a wrapper should normalize `null` and `undefined` to an empty array.

---

## 8. Practical `myApply()` using `Reflect.apply()`

```js
Object.defineProperty(Function.prototype, "myApply", {
    configurable: true,
    writable: true,
    enumerable: false,

    value: function (context, argsArray) {
        if (typeof this !== "function") {
            throw new TypeError("myApply must be called on a function");
        }

        return Reflect.apply(
            this,
            context,
            argsArray == null ? [] : argsArray
        );
    }
});
```

Important details:

- `this` is the function on which `myApply()` was called.
- `argsArray` is the array-like argument list.
- `argsArray == null` checks both `null` and `undefined`.
- Other invalid argument-list values are rejected by `Reflect.apply()`.
- The target function's return value is returned, and errors propagate.

This is a practical wrapper around native `Reflect.apply()`, not an independent implementation of the built-in.

---

## 9. Understanding `bind()`

Unlike `call()` and `apply()`, `bind()` does not invoke the target function immediately. It returns a new function with a bound `this` value and optionally pre-filled arguments.

```js
function greet(city, country) {
    console.log(`${this.name} is from ${city}, ${country}`);
}

const user = { name: "Alex" };
const boundGreet = greet.bind(user, "Mumbai");

boundGreet("India");
// "Alex is from Mumbai, India"
```

The bound function remembers:

- The original function.
- The bound `this` value.
- Arguments supplied when binding.

### Partial application

Partial application means pre-filling some arguments and returning a function that accepts the remaining arguments.

```js
function multiply(a, b) {
    return a * b;
}

const double = multiply.bind(null, 2);

double(5);  // 10
double(10); // 20
```

Arguments supplied during binding come first; arguments supplied when calling the bound function come afterward.

```js
function introduce(firstName, lastName, city) {
    console.log(`${firstName} ${lastName} lives in ${city}`);
}

const boundIntroduce = introduce.bind(null, "Alex", "Morgan");
boundIntroduce("Mumbai");
// "Alex Morgan lives in Mumbai"
```

---

## 10. Basic educational `myBind()`

```js
Function.prototype.myBind = function (context, ...bindArgs) {
    const originalFunction = this;

    return function (...callArgs) {
        return Reflect.apply(
            originalFunction,
            context,
            [...bindArgs, ...callArgs]
        );
    };
};
```

How it works:

1. `originalFunction` captures the function being bound.
2. `context` is captured by the closure.
3. `bindArgs` stores arguments supplied at binding time.
4. The returned function receives later arguments as `callArgs`.
5. The argument lists are combined in the correct order.
6. `Reflect.apply()` invokes the original function with the captured context.

This basic version does not correctly support native `bind()` constructor behavior. It is useful for understanding closures and partial application.

---

## 11. Constructor behavior of native `bind()`

Native bound functions can also be invoked with `new`.

When a bound function is invoked with `new`:

- The bound `this` value is ignored.
- A new instance is created.
- Arguments supplied during binding still come first.
- The original constructor's prototype relationship is preserved.

```js
function User(name) {
    this.name = name;
}

User.prototype.greet = function () {
    return `Hello, ${this.name}`;
};

const obj = { name: "Original" };
const BoundUser = User.bind(obj);
const user = new BoundUser("Alex");

console.log(user.name);             // "Alex"
console.log(obj.name);              // "Original"
console.log(user.greet());          // "Hello, Alex"
console.log(user instanceof User);  // true
```

### Why is the bound context ignored with `new`?

The `new` operation creates a new instance and supplies that instance as `this` to the constructor. Native bound functions do not replace this constructor behavior with their stored context.

### `new.target`

`new.target` distinguishes constructor invocation from ordinary invocation:

```js
function example() {
    console.log(new.target);
}

example();      // undefined
new example();  // example
```

- During an ordinary call, `new.target` is `undefined`.
- During construction, it identifies the constructor used with `new`.

### `Reflect.construct()`

```js
Reflect.construct(target, argumentsList, newTarget);
```

It constructs an instance using `target` and the supplied arguments. The optional `newTarget` controls the prototype used for the created instance.

---

## 12. Your `myBind()` implementation

This is the implementation you independently wrote:

```js
Function.prototype.myBind = function (context, ...bindArgs) {
    if (typeof this !== "function") {
        throw new TypeError(`${this} is not a function`);
    }

    const originalFunction = this;

    function bound(...callArgs) {
        const allArgs = [...bindArgs, ...callArgs];

        // Called with new
        if (new.target) {
            return Reflect.construct(
                originalFunction,
                allArgs,
                new.target === bound ? originalFunction : new.target
            );
        }

        // Called normally
        return Reflect.apply(
            originalFunction,
            context,
            allArgs
        );
    }

    return bound;
};
```

### Understand the `new.target` condition

```js
new.target === bound ? originalFunction : new.target
```

**Direct construction:**

```js
const BoundUser = User.myBind(obj);
const user = new BoundUser("Alex");
```

Here, `new.target === bound`, so `originalFunction` is passed as `newTarget` to `Reflect.construct()`. This gives the instance the original constructor's prototype.

**Subclass construction:**

```js
class Employee extends BoundUser {}
const employee = new Employee("Alex");
```

Here, `new.target` is `Employee`, so `Employee` is preserved as the construction target.

### Important limitations

This handles the core behaviors covered in our exercise, but it is not a complete specification-level replacement for native `bind()`.

For example:

- A bound arrow function should remain non-constructable. Your returned `bound` function is itself an ordinary constructable function, even though `Reflect.construct()` will reject the arrow as the target.
- Native bound functions have specific `name` and `length` behavior.
- Native bound functions have specific prototype and `instanceof` behavior.
- Native `bind()` preserves whether the original function is constructable.

For interviews, understand the core implementation and be able to discuss these limitations. Do not mistake an educational polyfill for a perfect native replacement.

---

## 13. Practical use cases

These methods are real JavaScript features, but you will not necessarily write them frequently in modern application code.

### `bind()`: preserving method context in callbacks

A method passed as a callback can lose its receiver:

```js
const user = {
    name: "Alex",

    greet() {
        console.log(`Hello ${this.name}`);
    }
};

setTimeout(user.greet, 1000);
```

The callback is invoked without `user` as its receiver, so `this` may not be what the method expects.

One fix:

```js
setTimeout(user.greet.bind(user), 1000);
```

Another common modern approach:

```js
setTimeout(() => user.greet(), 1000);
```

The arrow callback calls the method through `user`, preserving the method receiver.

### `call()`: borrowing a method

```js
const person1 = {
    name: "Alex",

    introduce() {
        console.log(`I'm ${this.name}`);
    }
};

const person2 = { name: "John" };

person1.introduce.call(person2);
// "I'm John"
```

This is called method borrowing: using a method with another object as its `this` value.

### `apply()`: passing a dynamic argument list

Historically, `apply()` was often used to pass an array of values as separate arguments:

```js
const numbers = [10, 20, 30];

Math.max.apply(null, numbers); // 30
```

Today, spread syntax is usually simpler:

```js
Math.max(...numbers); // 30
```

### In modern React

Modern function components and hooks often avoid the explicit `this` binding patterns associated with class components.

```jsx
function User() {
    const handleClick = () => {
        console.log("Clicked");
    };

    return <button onClick={handleClick}>Click</button>;
}
```

Older class components commonly used `.bind()` in constructors:

```jsx
class User extends React.Component {
    constructor(props) {
        super(props);
        this.handleClick = this.handleClick.bind(this);
    }

    handleClick() {
        console.log(this);
    }

    render() {
        return <button onClick={this.handleClick}>Click</button>;
    }
}
```

Seeing these methods less often in modern React does not make them irrelevant. They are part of JavaScript's function invocation model and remain useful with callbacks, methods, and older codebases.

---

## 14. What is worth remembering for interviews?

Prioritize understanding over memorizing every line.

| Topic | What to know |
|---|---|
| `call()` | Explicit `this`; individual arguments; immediate invocation |
| `apply()` | Explicit `this`; array-like argument list; immediate invocation |
| `bind()` | Returns a function; bound `this`; partial application |
| `this` | How invocation style determines the receiver |
| Strict mode | Preserves exact `this`; non-strict functions convert it |
| Arrow functions | Lexically inherit `this` |
| `Symbol()` | Unique property keys; useful in temporary-property demonstrations |
| `try...finally` | Cleanup even when an invoked function throws |
| Closures | How `bind()` remembers context and pre-filled arguments |
| `new.target` | Detects constructor invocation |
| `Reflect.apply()` | Invokes a function with explicit `this` and array-like arguments |
| `Reflect.construct()` | Constructs an instance and supports an explicit construction target |

### Interview questions to practice

1. What is the difference between `call`, `apply`, and `bind`?
2. How is `this` determined in an ordinary function?
3. How does strict mode change `this` behavior?
4. Why can a temporary-property implementation of `call()` fail to match native behavior?
5. Why use a Symbol for a temporary property?
6. Why is `try...finally` useful in that implementation?
7. What is the difference between `context.fn()` and `Reflect.apply(fn, context, args)`?
8. What does it mean for an object to be array-like?
9. What is partial application?
10. What happens when a bound function is invoked with `new`?
11. What does `new.target` tell us?
12. How do `Reflect.apply()` and `Reflect.construct()` differ?

---
