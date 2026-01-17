function User(name, age) {
  
    if (!new.target) {
        return new User(name, age);
    }
    

    this.name = name;
    this.age = age;
}

const arjun = new User("Arjun", 16);

console.log(arjun);
