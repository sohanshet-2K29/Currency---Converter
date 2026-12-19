const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
let dropdowns = document.querySelectorAll(".dropdown select");
let code1 = document.querySelector(".from select");
let code2 = document.querySelector(".to select");
let txt = document.querySelector("#txt1");
let arrow = document.querySelector("#arrow");
const update = (element) => {
  let curr = element.value;
  let currC = countryList[curr];
  let srci = `https://flagsapi.com/${currC}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = srci;

}
for (let val of dropdowns) {
  for (let code in countryList) {
    let newcode = document.createElement("option");
    newcode.innerText = code;
    newcode.value = code;
    if (val.name == "from" && code == "INR") {
      newcode.selected = "selected";
    }
    else if (val.name == "to" && code == "USD") {
      newcode.selected = "selected";
    }
    val.append(newcode);

  }
  update(val);
  val.addEventListener("change", (ele) => {
    update(ele.target);
  }
  );
}


let button = document.querySelector("#butt");
const getRate = async (v) => {
  let response = await fetch(v);
  let data = await response.json();
  return data;
}

button.addEventListener("click", async (evt) => {

  let amt = document.querySelector("form input");
  let amount = amt.value;
  if (amount < 0 || amount == "") { alert("enter valid amount"); return; }
  evt.preventDefault();

  let URL1 = `${BASE_URL}/${code1.value.toLowerCase()}.json`;
  let b = await getRate(URL1);
  let final = b[code1.value.toLowerCase()][code2.value.toLowerCase()] * amount;
  txt.innerText = `${final} ${code2.value}`;
});



arrow.addEventListener("click",()=>{
  let t = code1.value;
  code1.value = code2.value;
  code2.value=t;
  update(code1);
  update(code2);
});
