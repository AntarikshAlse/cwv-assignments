Function.prototype.myCall = function (obj, ...args) {

    // 1. Handle null/undefined context
    if (obj === null || obj === undefined) {
        obj = globalThis;
    }

    // 2. Convert primitive to Object FIRST
    obj = Object(obj);

    // 3. Create a unique property to avoid collisions
    const sym = Symbol();
    obj[sym] = this;

 let result;

try {
    result = obj[sym](...args);
} finally {
    delete obj[sym];
}

return result;
};


function greet(city){
    console.log(this.name, this);
};


Function.prototype.myBind = function (context, ...bindArgs){
    if (typeof this !== "function") {
        throw new TypeError(`${this} is not a function`);
    }
    const originalFunction = this;

    function bound (...callArgs){
        const allArgs = [...bindArgs, ...callArgs]
        // if new keyword called
        if(new.target){
            return Reflect.construct(
                originalFunction,
                allArgs,
                new.target === bound ? originalFunction: new.target // check subclass and preserve their behaviour
            )
        }
        // Called normally
        return Reflect.apply(
                originalFunction,
                context,
                allArgs
            )
        }
    return bound;
}
// Context Binding
function greet() {
    return this.name;
}

const user = { name: "Alex" };

const bound = greet.myBind(null);

console.log(bound()); // Alex


// partial Application

function multiply(a, b, c) {
    return this.value * a * b * c;
}

const obj = { value: 2 };

const Partialbound = multiply.myBind(obj, 3, 4);

console.log(Partialbound(5)); // 120


// Contstructer behaviour

function Person(name) {
    this.name = name;
}

const object = { name: "Original" };

const BoundPerson = Person.myBind(object);

const person = new BoundPerson("Alex");

console.log("Person obj ->",person.name); // Alex
console.log("Original",object.name);    // Original
console.log("Is New Obj",person instanceof Person); // true

