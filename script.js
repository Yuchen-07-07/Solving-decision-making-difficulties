let currentType = "";

let drinks = [
  "五十嵐",
  "麻古",
  "五桐號",
  "迷客夏",
  "珍煮丹",
  "鮮茶道",
  "Mr. Wish",
  "Tea's"
];
let foods = [
  "咖哩",
  "拉麵",
  "火鍋",
  "鍋燒意麵",
  "速食",
  "滷味",
  "麻辣燙",
  "炸雞"
];

function setType(type) {
  currentType = type;

  if (type === "drink") {
    document.getElementById("result").innerText = "已選擇：喝飲料";
  } else if (type === "food") {
    document.getElementById("result").innerText = "已選擇：吃東西";
  }
}

function randomPick() {
  if (currentType === "") {
    window.alert("請先選擇類型！");
    return;
  }

  let list;

  switch (currentType) {
    case "drink":
      list = drinks;
      break;
    case "food":
      list = foods;
      break;
  }

  let index = Math.floor(Math.random() * list.length);
  let answer = list[index];

  if (currentType === "drink") {
    document.getElementById("result").innerText = "今天喝：" + answer;
  } else {
    document.getElementById("result").innerText = "今天吃：" + answer;
  }
}
let i = 0,
  imgArr = new Array();
imgArr[0] =
  "https://images.pexels.com/photos/674574/pexels-photo-674574.jpeg?_gl=1*57x48a*_ga*NTI4NjI0MzI0LjE3NjU5Mzc1MDQ.*_ga_8JE65Q40S6*czE3NjcwMjM5MDIkbzIkZzEkdDE3NjcwMjYxNzckajIwJGwwJGgw";
imgArr[1] =
  "https://images.pexels.com/photos/19555252/pexels-photo-19555252.jpeg?_gl=1*6sdneo*_ga*NTI4NjI0MzI0LjE3NjU5Mzc1MDQ.*_ga_8JE65Q40S6*czE3NjcwMjM5MDIkbzIkZzEkdDE3NjcwMjY0MDckajI3JGwwJGgw";
imgArr[2] = "https://d3l76hx23vw40a.cloudfront.net/recipe/whk099-080b.jpg";
imgArr[3] =
  "https://www.foodnext.net/dispPageBox/getFile/GetImg.aspx?FileLocation=%2FPJ-FOODNEXT%2FFiles%2F&FileName=photo-08366-i.jpg";
imgArr[4] =
  "https://tokyo-kitchen.icook.network/uploads/recipe/cover/405284/05f2ea7b6b2ed55d.jpg";
imgArr[5] =
  "https://www.foodnext.net/dispPageBox/getFile/GetImg.aspx?FileLocation=%2FPJ-FOODNEXT%2FFiles%2F&FileName=photo-04115-i.jpg";
imgArr[6] =
  "https://www.skyful-group.com/uploads/images/a6ca75c43a34a957bce744cf44a9426e.jpg";

function showImg() {
  document.getElementById("ico").src = imgArr[i];
  i = (i + 1) % 7;
}

function show() {
  setInterval(showImg, 1500);
}