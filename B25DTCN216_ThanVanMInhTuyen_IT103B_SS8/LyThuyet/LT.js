const sum = (a, b) => {
  return a + b;
};
console.log(sum(10, 20));

// Ham nhan 1 ham khac lam tham so
function greet(name) {
  return `Hello ${name}`;
}
function processUserInput(callback) {
  const name = "RE";
  console.log(callback(name));
}

processUserInput(greet);

// Ham tra ve mot ham khac
function multiplyBy(x) {
  return function (y) {
    return x * y;
  };
}
const double = multiplyBy(2);
console.log(double(5));

// Callback
function sayHello(name) {
  //name ="RE"
  console.log("Hello" + name);
}

function proccessUser(callback) {
  const name = "RE";
  callback(name); // sayHello(name)
}
proccessUser(sayHello);
