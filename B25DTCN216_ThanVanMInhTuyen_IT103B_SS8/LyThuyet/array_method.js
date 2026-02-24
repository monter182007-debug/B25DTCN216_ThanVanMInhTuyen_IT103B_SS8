const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

//Su dung forEach
numbers.forEach((element, index, array) => {
  console.log(element, index, array);
});

// Loc cac phan tu trong mang la cac gia tri chan va tra ve mang do
let newArray = [];
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    newArray.push(numbers[i]);
  }
}
console.log(newArray);

// Su dung fillter:Su dung de duyet qua cac phan tu cua mang; Xu ly logic theo dieu kien va tra ve "1 Mang moi"
// Co ca phan tu thoa man dieu kien
const newNumber = numbers.filter((element) => {
  return element % 2 === 0;
});
console.log(newNumber);

// Bien doi mang numbers thanh 1 mang moi co format: ['So thu tu 1', So thu tu 2'........]
let covertNumbers = [];
for (let i = 0; i < numbers.length; i++) {
  covertNumbers.push(`So thu tu ${numbers[i]}`);
}
console.log(covertNumbers);

// Su dung map() : Su dung de duyet cac phan tu cua mang; Tra ve 1 mang moi co so luong phan tu bang voi so luog phan tu mang cu (Tuy nhien duoc dinh dang hoac chinh sua)
const mapNumber = numbers.map((element) => `So thu tu ${element}`);
console.log(mapNumber);

// Kiem tra xem lop CNNT co hoc tot ko (Dieu kien tat ca diem >=8)
const scores = [8, 9, 10, 10, 8];

const checkResults = (scores) => {
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < 8) {
      return false;
    }
  }
  return true;
};
console.log(checkResults(scores));

// every: DUyet qua cac phan tu cua mang ;
//Kiem tra dieu kien (Neu chi 1 phan tu sai thi tra ve false ,tat ca dung thi tra ve true)
const resultCheck = scores.every((element) => element >= 8);
console.log(resultCheck);

// Some: Duyet qua cac phan tu cua mang ;Kiem tra dieu kien
//(Neu chi can 1 phan tu dung thi tra ve true ,neu tat ca dieu kien sai thi tra ve false)
scores.some((element) => element > 8);

// reduce

let total = 0;
for (let i = 0; i < numbers.length; i++) {
  total += numbers[i];
}
console.log(total);

// Reduce
let newTotal = numbers.reduce((previousValue, currentVale) => {
  return previousValue + currentVale;
}, 1);
console.log(newTotal);
