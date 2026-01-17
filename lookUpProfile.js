let contacts = [
    {
        firstName: "Akira",
        lastName: "Laine",
        number: "0543236543",
        likes: ["Pizza", "Coding", "Brownie Points"]
    },
    {
        firstName: "Harry",
        lastName: "Potter",
        number: "0994372684",
        likes: ["Hogwarts", "Magic", "Hagrid"]
    },
    {
        firstName: "Sherlock",
        lastName: "Holmes",
        number: "0487345643",
        likes: ["Intriguing Cases", "Violin"]
    },
    {
        firstName: "Kristian",
        lastName: "Vos",
        number: "unknown",
        likes: ["JavaScript", "Gaming", "Foxes"]
    }
];

function lookUpProfile(contactName, prop) {
    const contact = contacts.filter(contact => {
        return contact.firstName == contactName;
    });
    if (contact.length === 0) {
        return "No such contact";
    }
    if (!(prop in contact[0])) {
        return "No such property";
    }
    return contact[0][prop];
}
console.log(lookUpProfile("Kristian", "lastName"));
