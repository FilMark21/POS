/*======================IDENTIFIER==================*/
const quantity = document.getElementById("calcDisplay"); //Quantity Input
const SubmitCalc = document.getElementById("submit"); //Submit To table 
//OrderType Selection
const btnScreenPrint = document.getElementById("ScreenPrinting"); 
const btnCorporateItem = document.getElementById("CorporateItem");
const btnDigitalPrinting = document.getElementById("DigitalPrinting");
const btnShirt = document.getElementById("Shirt");
const btnFullSublimation = document.getElementById("FullSublimation");
//Product Selection
const btnMugs = document.getElementById("btnMugs");
const btnPlainMugs = document.getElementById("btnPlainMugs");
const btnInnerColoredMugs = document.getElementById("btnInnerColoredMugs");
const btnMagicPlainHandleMugs = document.getElementById("btnMagicPlainHandleMugs");
const btnMagicHeartHandleMugs = document.getElementById("btnMagicHeartHandleMugs");
const btnTransparentMugs = document.getElementById("btnTransparentMugs");
const btnGoldMugs = document.getElementById("btnGoldMugs");
const btnSilverMugs = document.getElementById("btnSilverMugs");
const btnToteBags = document.getElementById("btnToteBags");
const btnEcoBags = document.getElementById("btnEcoBags");
const btnLanyard = document.getElementById("btnLanyard");
const btnUmbrella = document.getElementById("btnUmbrella");
const btnTumbler = document.getElementById("btnTumbler");
const btnButtonPin = document.getElementById("btnButtonPin");
const btnFoldingFan = document.getElementById("btnFoldingFan");
const btnInsertBallpen = document.getElementById("btnInsertBallpen");
const btnMousePad = document.getElementById("btnMousePad");
const btnPVCID = document.getElementById("btnPVCID");
const btnRefMagnetCard = document.getElementById("btnRefMagnetCard");
const btnRefMagnetCircle = document.getElementById("btnRefMagnetCircle");
const btnRetractableReel = document.getElementById("btnRetractableReel");
const btnSiliconIdProtector = document.getElementById("btnSiliconIdProtector");
//Size Selection
const SPLogo = document.getElementById("SPLogo");
const SPA4 = document.getElementById("SPA4");
const SPA3 = document.getElementById("SPA3");
//ScreeSnPrinting Color Selection
const ScreenPrintColor1 = document.getElementById("ScreenPrintColor1");
const ScreenPrintColor2 = document.getElementById("ScreenPrintColor2");
const ScreenPrintColor3 = document.getElementById("ScreenPrintColor3");
const ScreenPrintColor4 = document.getElementById("ScreenPrintColor4");
const ScreenPrintColor5 = document.getElementById("ScreenPrintColor5");
const ScreenPrintColorCMYK = document.getElementById("ScreenPrintColorCMYK");
//Table
const orderTableBody = document.querySelector("#OrderItem tbody");
//Universal Identified
var orderType = "";
var productType = "";
var TypeOfProductType = "";
var ProductSize = "";
var ProductColor = "";


/* ===================== CLOCK ===================== */
setInterval(() => {
  document.getElementById("datetime").textContent =
    new Date().toLocaleString();
}, 1000);

/* ===================== CART ===================== */
const cart = {};
const TAX_RATE = 0.12;

function addToCart(name, price) {
  if (!cart[name]) cart[name] = { price, qty: 0 };
  cart[name].qty++;
  renderCart();
}

function renderCart() {
  const tbody = document.getElementById("cart");
  tbody.innerHTML = "";
  let subtotal = 0;

  for (let item in cart) {
    const { price, qty } = cart[item];
    const total = price * qty;
    subtotal += total;

    tbody.innerHTML += `
      <tr>
        <td>${item}</td>
        <td>${qty}</td>
        <td>₱${price.toFixed(2)}</td>
        <td>₱${total.toFixed(2)}</td>
      </tr>
    `;
  }

  const tax = subtotal * TAX_RATE;
  const grand = subtotal + tax;

  document.getElementById("subtotal").value = subtotal.toFixed(2);
  document.getElementById("tax").value = tax.toFixed(2);
  document.getElementById("total").value = grand.toFixed(2);
}

/* ===================== CALCULATOR ===================== */
let calc = "";

function appendCalc(val) {
  calc += val;
  document.getElementById("calcDisplay").value = calc;
}

function clearCalc() {
  calc = "";
  document.getElementById("calcDisplay").value = "0";
}

function calculate() {
  try {
    calc = eval(calc).toString();
    document.getElementById("calcDisplay").value = calc;
  } catch {
    clearCalc();
  }
}

/* ===================== STEP HISTORY ===================== */
const stepHistory = [];
const selections = {};

/* ===================== UTILITIES ===================== */
function hideAllOptions() {
  document.querySelectorAll(".shirt-field").forEach(el => el.style.display = "none");
}

function setActive(btn) {
  if (!btn) return;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function saveCurrentStep() {
  const visible = document.querySelector(".shirt-field:not([style*='none'])");
  if (visible) stepHistory.push(visible.id);
}

function showOptions(...ids) {
  saveCurrentStep();

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    // Hide sibling divs only
    Array.from(el.parentElement.children)
      .filter(c => c !== el && c.classList.contains("shirt-field"))
      .forEach(sib => sib.style.display = "none");

    el.style.display = "block";
  });
}

/* ===================== PRODUCT SELECTION ===================== */
function selectProduct(type, btn) {
  stepHistory.length = 0;
  stepHistory.push("productButtons");

  selections.product = type;

  document.querySelectorAll("#productButtons button").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  document.getElementById("productButtons").style.display = "none";
  document.getElementById("productOptions").style.display = "block";

  hideAllOptions();

  if (type === "Screen Print") showOptions("screenPrintingSize");
  else if (type === "Corporate Item") showOptions("corporateitem");
  else if (type === "Digital Printing") showOptions("digitalPrintingOptions");
  else if (type === "FullSublimation") showOptions("FullSublimationOptions");
  else if (type === "Shirt") showOptions("ShirtsOptions");
}

/* ===================== SCREEN PRINT FLOW ===================== */
function selectScreenSize(size, btn) {
  selections.size = size;
  setActive(btn);
  showOptions("screenPrintingColor");
}

function selectScreenColor(color, btn) {
  selections.color = color;
  setActive(btn);
  console.log("Screen Print:", selections);
}

/* ===================== CORPORATE ITEMS ===================== */
function selectCorporate(type, btn) {
  selections.corporate = type;
  setActive(btn);

  hideAllOptions(); // I REMOVE LANG KUNG MAG INPUT NA

  if (type === "MUGS") showOptions("mugOptions");
  else if (type === "TOTE BAGS") showOptions("TotebagsOptions");
  else if (type === "ECO BAGS") showOptions("EcobagsOptions");
  else if (type === "TUMBLER") showOptions("tumblerBagOptionsOptions");
  else if (type === "LANYARD") showOptions("lanyardoptions");
  else if (type === "UMBRELLA") showOptions("UmbrellaOptions");
}

/* ===================== DIGITAL PRINT ===================== */
function selectDigital(type, btn) {
  selections.digital = type;
  setActive(btn);
  if (type === "Sublimation") showOptions("SublimationOptions");
}

/* ===================== GENERIC OPTION ===================== */
function selectOption(key, value, btn) {
  selections[key] = value || key; // fallback for single argument
  setActive(btn);
  console.log(selections);
}

/* ===================== LANYARD  ===================== */
function selectLanyardType(type, btn) {
  selections["Lanyard Type"] = type;
  setActive(btn);
  console.log("Lanyard selected:", selections["Lanyard Type"]);
}


function selectToteBagType(type, btn) {
  selections["Tote Bag Type"] = type;
  setActive(btn);
  console.log("Tote Bag selected:", selections["Tote Bag Type"]);
}

/* ===================== LANYARD & TOTE ===================== */
function selectShirtType(type, btn) {
  selections["Shirt Type"] = type;
  setActive(btn);
  console.log("Shirt selected:", selections["Shirt Type"]);
}
/* ===================== DIGITAL PRINTING OPTION ===================== */
function selectDigital(type, btn) {
  selections.type = type;
  setActive(btn);
  showOptions("ColoredShirtOptions");
}

function selectDigital(type, btn) {
  selections.type = type;
  setActive(btn);
  showOptions("PlainShirtOptions");
}




/* ===================== STEP-BY-STEP BACK BUTTON ===================== */
function goBack() {
  hideAllOptions();

  const lastStep = stepHistory.pop();

  if (!lastStep || lastStep === "productButtons") {
    document.getElementById("productOptions").style.display = "none";
    document.getElementById("productButtons").style.display = "flex";
    stepHistory.length = 0;
    return;
  }

  const el = document.getElementById(lastStep);
  if (el) el.style.display = "block";
}



/*=========================Functions Price & Calculation==========================*/
//Change Order Type
btnScreenPrint.addEventListener('click', () => {orderType = "Screen Printing";});
btnCorporateItem.addEventListener('click', () => {orderType = "Corporate Items";});
btnDigitalPrinting.addEventListener('click', () => {orderType = "Digital Printing";});
btnShirt.addEventListener('click', () => {orderType = "Shirt";});
btnFullSublimation.addEventListener('click', () => {orderType = "Full Sublimation";});
//Change Sizes
SPLogo.addEventListener('click', () => {ProductSize = "LOGO";});
SPA4.addEventListener('click', () => {ProductSize = "A4";});
SPA3.addEventListener('click', () => {ProductSize = "A3";});
//Change Product Type
btnMugs.addEventListener('click', () => {productType = "MUGS"});
btnPlainMugs.addEventListener('click', () => {TypeOfProductType = "Plain Mug"});
btnInnerColoredMugs.addEventListener('click', () => {TypeOfProductType = "INNER COLORED MUGS"});
btnMagicPlainHandleMugs.addEventListener('click', () => {TypeOfProductType = "MAGIC MUG (PLAIN HANDLE)"});
btnMagicHeartHandleMugs.addEventListener('click', () => {TypeOfProductType = "MAGIC MUG (HEART HANDLE)"});
btnTransparentMugs.addEventListener('click', () => {TypeOfProductType = "TRANSPARENT MUG"});
btnGoldMugs.addEventListener('click', () => {TypeOfProductType = "GOLD MUGS"});
btnSilverMugs.addEventListener('click', () => {TypeOfProductType = "SILVER MUG"});
//Change Color Type
ScreenPrintColor1.addEventListener('click', () => {ProductColor = "1 Color";});
ScreenPrintColor2.addEventListener('click', () => {ProductColor = "2 Colors";});
ScreenPrintColor3.addEventListener('click', () => {ProductColor = "3 Colors";});
ScreenPrintColor4.addEventListener('click', () => {ProductColor = "4 Colors";});
ScreenPrintColor5.addEventListener('click', () => {ProductColor = "5 Colors";});
ScreenPrintColorCMYK.addEventListener('click', () => {ProductColor = "CMYK";});

//Price input and Calculation
function RetrievePrice (){
    fetch("Product.json")
    .then(response => response.json())
    .then(data =>
      {
        let productName = "";
        let OrderPrice = 0;
        let totalprice = 0;
        let qty = parseInt(quantity.value, 10);
        if (orderType == "Screen Printing")
        {
          const itemorder = data[0].ScreenPrinting.find(
          product => product.name === productType && product.color == ProductColor && qty >= product.min && qty <= product.max
          );
          OrderPrice = itemorder.price;
          productName = orderType + " " + productType + " " + color;
        }
        if (orderType == "Corporate Items")
        {
          if (productType == "MUGS")
          {
          const itemorder = data[1].CorporateItems.find(
          product => product.name === productType && product.type == TypeOfProductType && qty >= product.min && qty <= product.max
          );
          OrderPrice = itemorder.price;
          productName = TypeOfProductType;
          }
        }

        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${productName}</td>  
          <td>${qty}</td>
          <td>₱${OrderPrice.toFixed(2)}</td>
          <td><strong>₱${totalprice.toFixed(2)}</strong></td>
        `;
        orderTableBody.prepend(row);
        console.log(productName + " " + OrderPrice)
      })
};
SubmitCalc.addEventListener('click', () => RetrievePrice());





