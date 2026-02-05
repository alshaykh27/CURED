//  get total
let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let countt = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = 'create';
let temp;

let SearchMood = "title";


function GetTotal() {
  if (price.value != "") {
    let result = +price.value + +taxes.value + +ads.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#040";
    if (total.innerHTML === "0") {
      total.style.background = "#ff4f8b";
    }
  } else {
    total.innerHTML = "";
    total.style.background = "#ff4f8b";
  }
}

// create proudect
let dataProuduct;
if (localStorage.proudect != null) {
  dataProuduct = JSON.parse(localStorage.proudect);
} else {
  dataProuduct = [];
}

// validation

function validateFormBorders() {
  
  title.style.border = "1px solid #ccc";
  price.style.border = "1px solid #ccc";
  category.style.border = "1px solid #ccc";

  let isValid = true;

  if (title.value.trim() === "") {
    title.style.border = "2px solid red";
    isValid = false;
  }

  if (price.value.trim() === "") {
    price.style.border = "2px solid red";
    isValid = false;
  }

  if (category.value.trim() === "") {
    category.style.border = "2px solid red";
    isValid = false;
  }

  return isValid;
}

 

submit.onclick = function () {

  if (!validateFormBorders()) {
    return;
  }
  let newProuduct = {
    title: title.value,
    price: price.value,
    taxes: taxes.value,
    ads: ads.value,
    discount: discount.value,
    total: total.innerHTML,
    count: countt.value,
    category: category.value,
  };

  // count
  if (mood === "create") {
    newProuduct.count = Number(newProuduct.count) || 1;

    // أضف المنتج مرة واحدة فقط
    dataProuduct.push(newProuduct);
  } else {
    dataProuduct[temp] = newProuduct;
    mood = "create";
    submit.innerHTML = "create";
  }

  // save loacalestorage
  localStorage.setItem("proudect", JSON.stringify(dataProuduct));
  // console.log(dataProuduct);
  ClearData();
  ShowData();
};;

// clear input
function ClearData() {
  title.value = "";
  price.value = "";
  taxes.value = "";
  ads.value = "";
  discount.value = "";
  total.innerHTML = "";
  countt.value = "";
  category.value = "";
}

// read
function ShowData() {
 
  // if (localStorage.proudect != null) {
  //   dataProuduct = JSON.parse(localStorage.proudect);
  // } else {
  //   dataProuduct [];
  // }
  
  dataProuduct = localStorage.proudect
    ? JSON.parse(localStorage.proudect)
    : [];

  let table = "";

  for (let i = 0; i < dataProuduct.length; i++) {
    table += CreateRow(i)
     
  }

  document.getElementById("tbody").innerHTML = table;

  let btndelet = document.getElementById("dalateall");
  btndelet.innerHTML =
    dataProuduct.length > 0
      ? `<button onclick="DeleteAll()">Delete All (${dataProuduct.length})</button>`
      : "";
}

ShowData();

// dealete
function DeletData(i) {
  dataProuduct[i].count--;
if (dataProuduct[i].count <= 0) {
  dataProuduct.splice(i, 1);
}

  localStorage.setItem("proudect", JSON.stringify(dataProuduct));
  ShowData(); //  re-render page
}

// function DeleteAll() {
//   localStorage.removeItem("proudect");
//   dataProuduct = [];
//   ClearData();

//   ShowData(); // clears page
// }
function DeleteAll() {
  localStorage.removeItem("proudect");
  dataProuduct = [];
  ClearData();
  ShowData();
}





// update
function UpdateDate(i) {
  title.value = dataProuduct[i].title;
   price.value = dataProuduct[i].price;
   taxes.value = dataProuduct[i].taxes;
   ads.value = dataProuduct[i].ads;
   discount.value = dataProuduct[i].discount;
  total.innerHTML = dataProuduct[i].total;
  GetTotal();
   countt.value = dataProuduct[i].count;
  category.value = dataProuduct[i].category;
  submit.innerHTML='Update'
  mood = "update";
  temp = i;
  scroll({
    top: 0,
    behavior:"smooth"
  })
   ShowData();
}





// search




function GetSearchMood(id) {
  let searchInput = document.getElementById("search");

  if (id === "SearchTitle") {
    SearchMood = "title";
    searchInput.placeholder = "Search By Title";
  } else {
    SearchMood = "category";
    searchInput.placeholder = "Search By Category";
  }

  searchInput.value = "";
  searchInput.focus();
}
function SearchData(value) {
  if (value === "") {
    ShowData();
    return;
  }

  let table = "";

  for (let i = 0; i < dataProuduct.length; i++) {
    if (SearchMood === "title") {
      if (dataProuduct[i].title.toLowerCase().includes(value.toLowerCase())) {
        table += CreateRow(i);
      }
    } else {
      if (
        dataProuduct[i].category.toLowerCase().includes(value.toLowerCase())
      ) {
        table += CreateRow(i);
      }
    }
  }

  document.getElementById("tbody").innerHTML = table;
}
function CreateRow(i) {
  return `
    <tr>
      <td>${i + 1}</td>
      <td>${dataProuduct[i].title}</td>
      <td>${dataProuduct[i].price}</td>
      <td>${dataProuduct[i].taxes}</td>
      <td>${dataProuduct[i].ads}</td>
      <td>${dataProuduct[i].discount}</td>
      <td>${dataProuduct[i].total}</td>
      <td>${dataProuduct[i].category}</td>
      <td>${dataProuduct[i].count}</td>
      <td><button onclick="DeletData(${i})">Delete</button></td>
      <td><button onclick="UpdateDate(${i})">Update</button></td>
    </tr>
  `;
}



// clean data
