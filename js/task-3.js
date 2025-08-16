// // Дано масив об'єктів. Створіть новий масив, що містить всі значення 
// // з масивів values кожного об'єкту, збережених в одному масиві. 
// // Очікуваний результат: [1, 2, 3, 4, 5, 6, 7, 8, 9].

// // const data = [
// //  { id: 1, values: [1, 2, 3] },
// //  { id: 2, values: [4, 5, 6] },
// //  { id: 3, values: [7, 8, 9] },
// //  ];

// // const result = data.flatMap((element) => element.values);
// // console.log(result);




// //  Задача 3
// // Дано масив об'єктів. 
// // Перевірте, чи є хоча б один об'єкт з віком менше 20 років. 
// // Очікуваний результат: true.

// //  const people = [
// //   { name: 'John', age: 27 },
// //   { name: 'Jane', age: 31 },
// //  { name: 'Bob', age: 19 },
// //  ];

// //   const hasUnder20 = people.some(person =>
// //     person.age < 20);
// //      console.log(hasUnder20);



// // Задача 4
// // Дано масив чисел [2, 4, 6, 8, 10]. 
// // Перевірте, чи є кожен елемент масиву парним. Очікуваний результат: true.

// //  const numbers = [2, 4, 6, 8, 10];
// //   console.log(numbers.every(number => number % 2 === 0));


// // Задача 5
// // Знайдіть перше непарне число

// //  const numbers = [2, 1, 6, 8, 9, 10, 12];
// //  const firstOdd = numbers.find(num => num % 2 !==0);
// //  console.log(firstOdd);


// // 6
// // Відсортуйте масив чисел [4, 2, 5, 1, 3] 
// // у порядку зростання. Очікуваний результат: [1, 2, 3, 4, 5].

// //  const numbersArray = [4, 2, 5, 1, 3];
// //  const sort = numbersArray.toSorted((a,b) => a-b)
// //  console.log(sort);



  
// // 7
// // Відсортуйте масив рядків ["banana", "orange", "apple", "pear"]
// //  у порядку алфавіту. 
// // Очікуваний результат: ["apple", "banana", "orange", "pear"].

// // const stringArray = ['banana', 'orange', 'apple', 'pear'];
// // const sortedArray = stringArray.sort();
// // console.log(sortedArray);


// // 8
// //  Відсортуйте масив об'єктів за віком у порядку зростання. 
// // Очікуваний результат: [{name: "Bob", age: 19}, {name: "John", age: 27}, {name: "Jane", age: 31}].

// // const users = [
// //   { name: 'John', age: 27 },
// //   { name: 'Jane', age: 31 },
// //   { name: 'Bob', age: 19 },
// //  ];
// //  const sortedByAge = users.sort((a, b) => a.age - b.age);
// //  console.log(sortedByAge);

// // 9
// // Дано масив об'єктів. 
// // Створіть новий масив, що містить тільки об'єкти, в яких 
// // вік більше 20 років. 
// // Очікуваний результат: [{name: "John", age: 27}, {name: "Jane", age: 31}]

// // const user = [
// //  { name: 'John', age: 27 },
// //  { name: 'Jane', age: 31 },
// //  { name: 'Bob', age: 19 },
// //  ];

// //  const over20 = user.filter(user => user.age > 20);
// //  console.log(over20);


// // 10
// // Дано масив чисел [1, 2, 3, 4, 5]. 
// // Застосуйте метод для обчислення суми елементів масиву.

// //  const numbers = [1, 2, 3, 4, 5];
// // const sum = numbers.reduce((total, num) => total + num, 0);
// // console.log(sum);


// // 11
// // const friends = [
// //     { passport: '03005988', name: 'Joseph Francis Tribbiani Jr', age: 32, sex: 'm' },
// //     { passport: '03005989', name: 'Chandler Muriel Bing', age: 33, sex: 'm' },
// //     { passport: '03005990', name: 'Ross Eustace Geller', age: 33, sex: 'm' },
// //     { passport: '03005991', name: 'Rachel Karen Green', age: 31, sex: 'f' },
// //     { passport: '03005992', name: 'Monica Geller', age: 31, sex: 'f' },
// //     { passport: '03005993', name: 'Phoebe Buffay', age: 34, sex: 'f' }
// // ];
// // const femalePassports = friends
// // .filter(girl => girl.sex === `f`)
// // .map(girl => girl.passport);

// // console.log(femalePassports);



// // 12
// // маємо масив об'єктів, який представляє список товарів і їх цін:
// // Завдання: Знайдіть суму вартості всіх товарів, які коштують більше 10 гривень.
// // const products = [
// //   { name: 'Milk', price: 20 },
// //   { name: 'Bread', price: 10 },
// //   { name: 'Eggs', price: 15 },
// // ];

// // const totalPrice = products
// // .filter(product => product.price > 10)
// // .reduce((sum, product) => sum + product.price, 0);

// // console.log(totalPrice);


// // 13
// //Напиши клас Rectangle який створює об'єкт
// //з ​властивостями height, width
// //і методом calculateArea() для підрахунку прлощі прямокутника.

// // class Rectangle {
// //     constructor(width, height) {
// //         this.width = width;
// //         this.height = height;
// //     }
// //     calculateArea() {
// //         return this.width * this.height;
// //     }
// // }
// // const rect = new Rectangle(10, 0);
// // console.log(rect.calculateArea());


// // 14
// // Створіть клас BankAccount, який має конструктор для зберігання балансу.
// // Додайте методи:
// // withdraw - метод для зняття готівки. Отримує в якості аргументу
// // суму готівки котру потрібно зняти. Готівку можна зняти за умови,
// // що баланс більше або дорівнює сумі, котру хоче зняти користувач.
// // Виводить повідомлення: `Знято amount грн. Залишок на рахунку: balance грн.`
// // або "Недостатньо коштів на рахунку."
// // deposit - метод для пововнення балансу. Отримує в якості аргументу.
// // суму котру користувач хоче покласти на рахунок.
// // Виводить повідомлення: `Поповнено amount грн. Залишок на рахунку: balance грн.`
// // checkBalance - метод для перевірки балансу. 
// // Виводить повідомлення `Залишок на рахунку: balance грн.`

// // class BankAccount {
// //     constructor(balance) {
// //         this.balance = balance;
// //     }
// //     withdraw(amount) {
// //         if (this.balance >= amount) {
// //             this.balance -= amount;
// //             console.log(`Знято ${amount} грн. Залишок на рахунку: ${this.balance} грн.`);
// //         } else {
// //             console.log("Недостатньо коштів на рахунку.");
// //         }
// //     }
// //     deposit(amount) {
// //         this.balance += amount;
// //         console.log(`Поповнено ${amount} грн. Залишок на рахунку: ${this.balance} грн.`);
// //     }
// //     checkBalance() {
// //         console.log(`Залишок на рахунку: ${this.balance} грн.`);
// //     }

// // }
// // const account1 = new BankAccount(1000);
// // account1.checkBalance();
// // account1.withdraw(200);
// // account1.deposit(500);




// // 15
// // Напиши клас Client який створює об'єкт з властивостями login email.
//  // Оголоси приватні властивості #login #email, доступ до яких зроби 
//  // через геттер та сеттер login email

//  class Client {
//     #login;
//     #email;

//     constructor(login, email) {
//         this.#login = login;
//         this.#email = email;
//     }
//     get login() {
//      return this.#login;
//     }
//     set login(newLogin) {
//         this.#login = newLogin;
//     }
//     get email() {
//         return this.#email;
//     }
//     set email(newEmail) {
//         this.#email = newEmail;
//     }
//  }
//  const client = new Client("Petya 123","Petya@mail.com");
//  console.log(client.login);
//  console.log(client.email);

//  client.login = "Tototo";
//  client.email = "Tototo@mail.com";
//  console.log(client.login);
//  console.log(client.email);



// 16
//  Наслідування у класах!
  // Cтворіть клас `Person`, який містить наступні властивості:
  //  - `name` - ім'я людини;
  //  - `age`- вік людини;
  //  - `gender` - стать людини;
  //  - `email`- електронна пошта людини.
  
  // Крім того, клас `Person` має мати метод `getDetails()`,
  // який повертає об'єкт з ім'ям, віком, статтю 
  //та електронною поштою людини.
// Потім Створіть клас `Employee`, який розширює клас `Person` і містить наступні властивості:
  //  - salary - зарплата співробітника;
  //  - department - відділ, в якому працює співробітник.
  //  Крім того, клас `Employee` має мати метод `getEmployeeDetails()`, який повертає об'єкт з зарплатою співробітника та відділом, в якому він працює.


  class Person {
    constructor(name, age, gender, email) {
        this.name = name;
        this.age = age;
        this.gender = gender;
        this.email = email;
    }
    getDetails() {
       return {
        name: this.name,
        age: this.age,
        gender: this.gender,
        email: this.email,
       } 
    }
  }
  class Employee extends Person {
    constructor(name, age, gender, email, salary, department) {
        super(name, age, gender, email);
        this.salary = salary;
        this.department = department;
    }
    getEmpoyeeDetails(){
        return {
            salary: this.salary,
            department: this.department,
        };
    }
  }
  const person1 = new Person("Ольга", 25, "female", "olga@mail.com");
  console.log(person1.getDetails());

  const employee1 = new Employee("Таня", 30, "male", "tanya@mail.com",30000, "IT");
  console.log(employee1.getEmpoyeeDetails());
  