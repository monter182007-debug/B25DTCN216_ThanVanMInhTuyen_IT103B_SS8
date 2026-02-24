const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Allisson - GoalKeeper",
];
const filterPlayersByPosition = (position, newPlayers) => {
  let newName = newPlayers.filter((element) => {
    return element.includes(position);
  });
  return newName;
};
let midfielder = filterPlayersByPosition("Midfielder", players);
console.log(midfielder);
let forward = filterPlayersByPosition("Forward", players);
console.log(forward);
