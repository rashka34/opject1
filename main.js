let student = {
    name: "Amina",
    age: 20,
    course: "Data Science"
};

console.log(student);


let car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};

console.log(car);

let phone = {
    company: "Samsung",
    storage: "128GB",
    battery: "85%"
};

console.log(phone);


function Employee(name, salary, role) {
    this.name = name;
    this.salary = salary;
    this.role = role;
}

let emp1 = new Employee("Khalid", 500, "Manager");
console.log(emp1);


function Product(productName, price, inStock) {
    this.productName = productName;
    this.price = price;
    this.inStock = inStock;
}

let laptop = new Product("Laptop", 1200, true);
console.log(laptop);


function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
}

let book = new Book("JavaScript Basics", "John Doe", 250);
console.log(book);


class Teacher {
    constructor() {
        this.name = "Fatima";
        this.subject = "Math";
        this.experience =
        
        class BankAccount {
    constructor(accountNumber, ownerName, balance) {
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = balance;
    }
}

let acc = new BankAccount("AC12345", "Abdirahman", 3000);
console.log(acc);
5;
    }
}

let teacher = new Teacher();
console.log(teacher);


class BankAccount {
    constructor(accountNumber, ownerName, balance) {
        this.accountNumber = accountNumber;
        this.ownerName = ownerName;
        this.balance = balance;
    }
}

let acc = new BankAccount("AC12345", "Abdirahman", 3000);
console.log(acc);


class Animal {
    constructor(type, color, age) {
        this.type = type;
        this.color = color;
        this.age = age;
    }
}

let cat = new Animal("Cat", "White", 2);
console.log(cat);



let laptopObj = {
    brand: "Dell",
    ram: "8GB",
    price: 700
};

console.log(laptopObj.brand);
laptopObj.ram = "16GB";
console.log(laptopObj);


let profile = {
    username: "Ali2025",
    email: "ali@example.com",
    age: 22
    
};

console.log("Old email:", profile.email);
profile.email = "ali.new@example.com";
console.log(profile);


let room = {
    roomNumber: 105,
    price: 50,
    type: "Single"
};

console.log(room.price);
room.price = 40;
console.log(room);


let honda = {
    brand: "Honda",
    model: "Civic",
    year: 2019
};

honda.owner = "Omar";
honda["last-service-date"] = "2025-01-01";

console.log(honda);



let studentObj = {
    name: "Maryam",
    grade: "A",
    school: "Afbaro Academy"
};

studentObj.age = 18;
studentObj["favorite-subject"] = "Physics";

console.log(studentObj);


let item = {
    itemName: "Milk",
    price: 2,
    category: "Food"
};

item.quantity = 30;
item["discount-percentage"] = 10;

console.log(item);


let menu = {
    burger: 5,
    pizza: 8,
    juice: 3
};

for (let item in menu) {
    console.log(item, "=", menu[item]);
}




let city = {
    population: 500000,
    mayor: "Hassan",
    area: "200 sq km"
};

for (let key in city) {
    console.log(key, ":", city[key]);
}


let schedule = {
    math: "8:00 AM",
    english: "10:00 AM",
    science: "1:00 PM"
};

for (let subject in schedule) {
    console.log(subject, "=>", schedule[subject]);
}


let movie = {
    title: "Inception",
    duration: "2h 30m",
    rating: 9
};

let jsonMovie = JSON.stringify(movie);
console.log(jsonMovie);


let jsonStr = '{"name":"Sara","age":25,"country":"Kenya"}';

let obj = JSON.parse(jsonStr);

console.log(obj.name);
console.log(obj.age);
console.log(obj.country);



let weather = {
    temperature: 32,
    humidity: "70%",
    condition: "Sunny"
};

let toJson = JSON.stringify(weather);
let backToObj = JSON.parse(toJson);

console.log(backToObj);
