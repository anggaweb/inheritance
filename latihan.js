//Latihan: Membuat Kelas dan Pewarisan
// Buat kelas Animal sebagai kelas dasar
// dan kelas Dog serta Bird sebagai kelas turunan
// dengan metode yang sesuai.
console.log("------------Animal Inheritance Test------------");
class Animal {
    constructor(name) {
        this.name = name;
    }
    
    speak() {
        console.log(`${this.name} sedang bersuara.`);
    }
}

class Dog extends Animal {
    bark() {
        console.log(`${this.name} sedang menggonggong.`);
    }
}

class Bird extends Animal {
    fly() {
        console.log(`${this.name} sedang terbang.`);
    }
}

const dog = new Dog('Buddy');
dog.speak(); // Output: Buddy sedang bersuara.  
dog.bark(); // Output: Buddy sedang menggonggong.

const bird = new Bird('Tweety');
bird.fly(); // Output: Tweety sedang terbang.

console.log("------------Employee Inheritance Test------------");
//sistem kepegawaian menggunakan inheritance
class Employee {
    constructor(name, position, salary) {
        this.name = name;
        this.position = position;
        this.salary = salary;
    }
    
    work() {
        console.log(`${this.name} yang bekerja sebagai ${this.position} sedang bekerja, dengan gaji $${this.salary}.`);
    }
}

class Manager extends Employee {
    constructor(name, position, department, salary) {
        super(name, position, department, salary); // Memanggil constructor dari kelas induk (Employee)
        this.department = department; // Menambahkan properti baru
    }
    
    lead() {
        console.log(`${this.name} yang merupakan ${this.position} dari departemen ${this.department} sedang memimpin tim, dengan gaji $${this.salary}.`);
    }
}

const manager = new Manager('Alice', 'Manager', 'IT', 7000);
manager.lead(); // Output: Alice yang merupakan Manager dari departemen IT sedang memimpin tim.

const employee = new Employee('Bob', 'Staff', 5000);
employee.work(); // Output: Bob yang bekerja sebagai Staff sedang bekerja, dengan gaji $5000