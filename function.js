function greet() {
    console.log("Hello Kishan!");
}

greet(); // Output: Hello Kishan!

//function with parameters
function greet(name) {
    console.log("Hello " + name);
}
greet("Kishan"); // Output: Hello Kishan
greet("Rahul");

//function with return value
function add(a,b) {
    return a+b;
}
let result = add(5,10);

console.log("Addition is: " + result);

//arrow function
const sayHello = () => {
    console.log("Hello");
};

sayHello(); // Output: Hello