# call() / apply() / bind() — Quick Revision

## Core differences

| Method | Args | Execution |
|---|---|---|
| `call()` | Individual | Immediate |
| `apply()` | Array / array-like | Immediate |
| `bind()` | Individual, pre-fillable | Returns new function for later |

```js
fn.call(ctx, a, b);
fn.apply(ctx, [a, b]);
const bound = fn.bind(ctx, a); bound(b); // partial application
```

## `this` rules

- Ordinary functions: `this` = object before the dot at **call time**.
- **Arrow functions**: lexical `this` — `call`/`apply`/`bind` cannot change it.
- `call`/`apply`/`bind` set `this` explicitly.

## Strict vs non-strict (supplied `this` conversion)

| Supplied `this` | Non-strict | Strict |
|---|---|---|
| `null` / `undefined` | Global object | Preserved |
| Primitive (`5`, `"hi"`) | Boxed (`Number`, `String`) | Preserved |
| Object | Same | Same |

## myCall (educational pattern)

```js
context = Object(context);
const sym = Symbol();
try { context[sym] = this; return context[sym](...args); }
finally { delete context[sym]; }
```

- **Symbol**: unique key, avoids property collision.
- **try/finally**: cleans up even if fn throws (error still propagates).
- **Limitations**: mutates context; fails on frozen objects; doesn't match strict-mode `this` conversion (invoked as method, not via explicit this).

## myCall / myApply (practical — via Reflect.apply)

```js
value: function (context, ...args) {
    return Reflect.apply(this, context, args);
}
// myApply: normalize argsArray == null ? [] : argsArray
```

- `Reflect.apply(fn, ctx, argsList)` — accepts array-like lists; conversion of `null`/primitives depends on **target function's strictness**, not Reflect.
- `apply()` accepts array-likes (index props + `length`), not just iterables. Spread `...` requires iterables.
- `defineProperty` on prototype → non-enumerable, avoids polluting `for...in`.

## myBind essentials

```js
function bound(...callArgs) {
    const allArgs = [...bindArgs, ...callArgs];
    if (new.target) {
        return Reflect.construct(originalFn, allArgs,
            new.target === bound ? originalFn : new.target);
    }
    return Reflect.apply(originalFn, context, allArgs);
}
```

- Closure captures `context` + `bindArgs`; call args append after bind args.
- **`new` on bound fn**: bound `this` ignored, new instance used; bind args still come first; `instanceof Original` works.
- `new.target === bound` → pass `originalFn` as newTarget (correct prototype). Subclass → preserve `new.target`.
- **Limitations**: doesn't preserve non-constructable (arrow) status, native `name`/`length` behavior.

## Use cases

- `bind` → fix lost context in callbacks: `setTimeout(user.greet.bind(user))` or `() => user.greet()`.
- `call` → method borrowing: `person1.introduce.call(person2)`.
- `apply` → dynamic arg lists: `Math.max.apply(null, nums)` → modern: `Math.max(...nums)`.
- React: class components bind in constructor; function components + hooks avoid `this`.

## One-liners to remember

- `call` = now, commas. `apply` = now, array. `bind` = later, returns fn.
- Strict mode preserves exact `this`; non-strict converts it.
- `context.fn(...args)` = method call (dot decides `this`); `Reflect.apply(fn, ctx, args)` = explicit `this` argument.
- `new.target`: `undefined` on normal call, the constructor on `new`.
- `Reflect.construct(target, args, newTarget)` — newTarget controls the prototype.
- Polyfills are educational approximations — know the limitations, don't call them perfect.
