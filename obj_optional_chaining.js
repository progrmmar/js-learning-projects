const user = {
    name: "Arjun",
    age: 16,
    admin() {
        console.log("I am Admin");
    }
};

const key = prompt("Key: ");

console.log(user?.[key]);
