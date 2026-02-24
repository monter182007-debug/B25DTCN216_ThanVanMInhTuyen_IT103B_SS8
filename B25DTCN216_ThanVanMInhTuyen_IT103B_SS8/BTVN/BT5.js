const players = [
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Allisson - GoalKeeper - 0 - 1",
];

const reportTopPerformers = (minPerformance, arrayPlayer) => {
  let topPlayers = arrayPlayer
    .map((playerString) => {
      let parts = playerString.split(" - ");
      let name = parts[0];
      let performace = +parts[2] + +parts[3];
      return [name, performace];
    })
    .filter((playerStat) => {
      return playerStat[1] >= minPerformance;
    });
  if (topPlayers.length === 0) {
    console.log("Tổng hiệu suất: 0");
    return 0;
  }
  topPlayers
    .map((playerStat) => {
      return `${playerStat[0]} : ${playerStat[1]}`;
    })
    .forEach((displayString) => {
      // In chuỗi ra màn hình
      console.log(displayString);
    });

  let totalPerformance = topPlayers.reduce((currentTotal, playerStats) => {
    return currentTotal + playerStats[1];
  }, 0);
  console.log(`Tổng hiệu suất: ${totalPerformance}`);
  return totalPerformance;
};
reportTopPerformers(30, players);
reportTopPerformers(20, players);
reportTopPerformers(50, players);
