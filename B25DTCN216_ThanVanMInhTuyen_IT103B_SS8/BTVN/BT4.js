const players = [
  "Messi - Forward - 25",
  "Ronaldo - Forward - 30",
  "Neymar - Forward - 18",
  "De Bruyne - Midfielder - 8",
  "Kante - Midfielder - 2",
  "Van Dijk - Defender - 5",
  "Allisson - GoalKeeper - 0",
];

const getReversedNames = (nameArray) => {
  let newArray = nameArray.map((element) => {
    let newArrays = element.split(" - ");
    return newArrays[0];
  });
  let reverseArray = newArray.reverse();
  return reverseArray;
};

let reverse = getReversedNames(players);
console.log(reverse);
