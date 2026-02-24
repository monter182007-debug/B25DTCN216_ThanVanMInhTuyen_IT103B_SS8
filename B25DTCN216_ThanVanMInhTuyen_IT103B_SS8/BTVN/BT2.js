const playersName = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Allisson",
];

const getUpperNames = (newPlayersName) => {
  let name = newPlayersName.map((element) => element.toUpperCase());
  return name;
};
console.log(getUpperNames(playersName));
console.log(playersName);
