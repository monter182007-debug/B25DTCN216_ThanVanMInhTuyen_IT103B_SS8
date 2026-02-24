const players = [
  "Messi - Forward - 25 - 15 - 34",
  "Ronaldo - Forward - 30 - 10 - 38",
  "Neymar - Forward - 18 - 20 - 32",
  "De Bruyne - Midfielder - 8 - 25 - 35",
  "Kante - Midfielder - 2 - 5 - 36",
  "Van Dijk - Defender - 5 - 3 - 33",
  "Alisson - Goalkeeper - 0 - 1 - 37",
];

const reportByPosition = (minGoals, arrayPlayer) => {
  console.log("BÁO CÁO HIỆU SUẤT THEO VỊ TRÍ");

  // 1. Cắt từng phần tử ra 1 mảng
  let qualifiedPlayers = arrayPlayer
    .map((playerString) => {
      let parts = playerString.split(" - ");
      let name = parts[0];
      let position = parts[1];
      let goals = +parts[2];
      let assists = +parts[3];
      let matches = +parts[4];
      return [name, position, goals, assists, matches];
    })
    .filter((playerStats) => {
      return playerStats[2] >= minGoals;
    });

  // 2. Tìm vị trí các nhóm
  let uniquePositions = [];
  qualifiedPlayers.forEach((element) => {
    let position = element[1];
    if (!uniquePositions.includes(position)) {
      uniquePositions.push(position);
    }
  });

  // 3. Tính toán các phần dưới
  let teamTotalGoals = 0;
  uniquePositions.forEach((currentPosition) => {
    let playerPosition = qualifiedPlayers.filter((playerData) => {
      return playerData[1] === currentPosition;
    });

    let playerCount = playerPosition.length;
    let totalGoals = playerPosition.reduce((sum, p) => sum + p[2], 0);
    let totalAssists = playerPosition.reduce((sum, p) => sum + p[3], 0);
    let totalMatches = playerPosition.reduce((sum, p) => sum + p[4], 0);

    let averagePerformance = (
      (totalGoals + totalAssists) /
      totalMatches
    ).toFixed(2);

    teamTotalGoals = teamTotalGoals + totalGoals;

    console.log(`${currentPosition}:`);
    console.log(`- Số cầu thủ: ${playerCount}`);
    console.log(`- Tổng bàn thắng: ${totalGoals}`);
    console.log(`- Tổng kiến tạo: ${totalAssists}`); // ĐÃ SỬA: totalAssists
    console.log(`- Tổng số trận: ${totalMatches}`);
    console.log(`- Trung bình hiệu suất/trận: ${averagePerformance}`);
    console.log(""); // Thêm dòng trống cho dễ nhìn
  });

  console.log("----------------------");
  console.log(`Tổng bàn thắng toàn đội : ${teamTotalGoals}`);
};

reportByPosition(5, players);
