// const arr = new Array("Arjun");
// console.log(arr);

/*Boolean Literals
const bool = new Boolean(6);
console.log(bool.valueOf());*/

/*class User {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    fullName() {
        return this.firstName + this.lastName;
    }
}

const Arjun = new User("Arjun", " Roy");
// console.log(Arjun.fullName());

const Aditi = new User("Aditi", " Rani ghosh");
console.log(Aditi.fullName());
*/

/*point literals
const num = new Number(5.5e12);
console.log(num.valueOf());*/

// object
/*const obj = {
    // __proto__
    __proto__: theProtoObj,
    // Shorthand for 'handler: handler'
    handler,
    // Methods
    toString() {
        // Super calls
        return `d ${super.toString()}`;
    },
    // Computed (dynamic) property names
    ["prop_" + (() => 42)()]: 42
};
*/
/*const Arjun = {
    firstName: "Arjun",
    lastName: " Roy",
    get fullName() {
        return this.firstName + this.lastName;
    },
    set setName(n) {
        this.firtName + this.lastName;
    }
};
console.log(Arjun.setName());
*/

// string literals
/*const name = new String("Arjun roy");
console.log(name.valueOf());
*/

// tagged templates
const formatArg = arg => {
    if (Array.isArray(arg)) {
        // Print a bulleted list
        return arg.map(part => `- ${part}`).join("\n");
    }
    if (arg.toString === Object.prototype.toString) {
        // This object will be serialized to "[object Object]".
        // Let's print something nicer.
        return JSON.stringify(arg);
    }
    return arg;
};

const print = (segments, ...args) => {
    // For any well-formed template literal, there will always be N args and
    // (N+1) string segments.
    let message = segments[0];
    segments.slice(1).forEach((segment, index) => {
        message += formatArg(args[index]) + segment;
    });
    console.log(message);
};

/*const todos = [
    "Learn JavaScript",
    "Learn Web APIs",
    "Set up my website",
    "Profit!"
];*/
const todos = "programming"

const progress = { javascript: 20, html: 50, css: 10 };

print`I need to do:
${todos}
My current progress is: ${progress}
`;

// I need to do:
// - Learn JavaScript
// - Learn Web APIs
// - Set up my website
// - Profit!
// My current progress is: {"javascript":20,"html":50,"css":10}
