const squads = [
  ["Nguyen Van A", 10, "FW"],
  ["Tran Van B", 5, "MF"],
  ["Le Van C", 2, "DF"],
  ["Pham Van D", 12, "FW"],
  ["Hoang Van E", 0, "GK"],
  ["Dang Van F", 7, "MF"],
];

// --- CÁC HÀM XỬ LÝ CHỨC NĂNG ---

const displayMenu = () => {
  return +prompt(`
    === FOOTBALL ANALYTICS MENU ===
    1. Xem danh sách
    2. Tìm kiếm (Find)
    3. Lọc vị trí (Filter)
    4. Tổng bàn thắng (Reduce)
    5. Kiểm tra hiệu suất (Some/Every)
    0. Thoát

    Nhập lựa chọn của bạn:
  `);
};

// Chức năng 1: Xem danh sách
const viewPlayers = () => {
  console.log("\n--- DANH SÁCH TOÀN BỘ ĐỘI BÓNG ---");

  squads.forEach((element) => {
    let name = element[0];
    let goal = element[1];
    let position = element[2];

    console.log(`${name} (${position}): ${goal} bàn thắng`);
  });
};

// Chức năng 2: Tìm kiếm theo tên
const findPlayer = () => {
  let searchName = prompt("Nhập tên cầu thủ cần tìm:");

  // Viết tách dòng, lôi tên ra kiểm tra
  let foundPlayer = squads.find((element) => {
    let name = element[0];
    return name === searchName;
  });

  if (foundPlayer !== undefined) {
    let name = foundPlayer[0];
    let goal = foundPlayer[1];
    let position = foundPlayer[2];
    console.log(`\n=> Đã tìm thấy: ${name} (${position}) - ${goal} bàn thắng`);
  } else {
    console.log(`\n=> Không tìm thấy cầu thủ tên "${searchName}"`);
  }
};

// Chức năng 3: Lọc theo vị trí
const filterByPosition = () => {
  let searchPos = prompt(
    "Nhập vị trí cần lọc (VD: FW, MF, DF, GK):",
  ).toUpperCase();

  // Viết tách dòng, lôi vị trí ra so sánh
  let filteredPlayers = squads.filter((element) => {
    let position = element[2];
    return position === searchPos;
  });

  console.log(`\n--- DANH SÁCH CẦU THỦ VỊ TRÍ ${searchPos} ---`);

  if (filteredPlayers.length > 0) {
    filteredPlayers.forEach((element) => {
      let name = element[0];
      let goal = element[1];
      console.log(`${name} - ${goal} bàn thắng`);
    });
  } else {
    console.log("Không có cầu thủ nào ở vị trí này.");
  }
};

// Chức năng 4: Tính tổng bàn thắng
const calculateTotalGoals = () => {
  // Viết tách dòng cho ông Thủ quỹ
  let totalGoals = squads.reduce((sum, element) => {
    let goal = element[1]; // Lấy số bàn thắng
    return sum + goal; // Cộng vào ống heo
  }, 0);

  console.log(`\n=> Tổng số bàn thắng của toàn đội là: ${totalGoals} bàn`);
};

// Chức năng 5: Kiểm tra hiệu suất
const checkPerformance = () => {
  console.log("\n--- KIỂM TRA HIỆU SUẤT ---");

  // 1. Kiểm tra xem có cầu thủ nào (some) số bàn thắng = 0 không
  let hasZeroGoal = squads.some((element) => {
    let goal = element[1];
    return goal === 0;
  });

  if (hasZeroGoal === true) {
    console.log("1. Có cầu thủ nào chưa ghi bàn không? => Có");
  } else {
    console.log("1. Có cầu thủ nào chưa ghi bàn không? => Không");
  }

  // 2. Kiểm tra xem tất cả (every) đều có số bàn thắng > 0 đúng không
  let allScored = squads.every((element) => {
    let goal = element[1];
    return goal > 0;
  });

  if (allScored === true) {
    console.log("2. Tất cả cầu thủ đều đã ghi bàn? => Đúng");
  } else {
    console.log("2. Tất cả cầu thủ đều đã ghi bàn? => Sai");
  }
};

// --- CHƯƠNG TRÌNH CHÍNH (ĐIỀU HƯỚNG) ---

let choice;
do {
  choice = displayMenu();
  switch (choice) {
    case 1:
      viewPlayers();
      break;
    case 2:
      findPlayer();
      break;
    case 3:
      filterByPosition();
      break;
    case 4:
      calculateTotalGoals();
      break;
    case 5:
      checkPerformance();
      break;
    case 0:
      console.log("\n=> Đã thoát chương trình. Tạm biệt!");
      break;
    default:
      alert("Lựa chọn không hợp lệ. Vui lòng chọn từ 0 đến 5.");
      break;
  }
} while (choice !== 0);
