const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Allisson - GoalKeeper",
];

const displayPlayer = (newPlayers) => {
  newPlayers.forEach((element) => {
    console.log(element);
  });
};
displayPlayer(players);
