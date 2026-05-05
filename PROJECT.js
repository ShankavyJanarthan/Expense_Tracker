
// GET ELEMENTS FROM HTML
let balance = document.getElementById("balance");
let money_plus = document.getElementById("money-plus");
let money_minus = document.getElementById("money-minus");
let list = document.getElementById("list");
let form = document.getElementById("form");
let text = document.getElementById("text");
let amount = document.getElementById("amount");
let message = document.getElementById("message");

// CREATE DATA INPUT (DAILY BUDGET)
let dateSelector = document.createElement("input");
dateSelector.type = "date";

// SET TODAY DATE 
dateSelector.value = new Date().toISOString().split("T")[0];

// ADD DATE TO TOP OF CONTAINER
document.querySelector(".container").prepend(dateSelector);

// GET SAVED DATA FROM localStorage
let allData = JSON.parse(localStorage.getItem("dailyBudget")) || {};

// GET SELECTED DATA
function getDate() {
    return dateSelector.value;
}

// GET TRANSACTIONS FOR SELECTED DATE
function getTransactions() {
    let date = getDate();

    // IF NO DATE FOR THIS DATE
    if (!allData[date]) {
        allData[date] = [];
    }

    return allData[date];
}

// SAVE DATA TO localStorage
function saveData() {
    localStorage.setItem("dailyBudget", JSON.stringify(allData));
}

// UPDATE (balance, list, message)
function updateUI() {
    let transactions = getTransactions();

    let income = 0;
    let expense = 0;

    // CLEAR LIST BEFORE RE-RENDER
    list.innerHTML = "";

    // LOOP TRANSACTIONS
    transactions.forEach((t, index) => {
        let li = document.createElement("li");

        // ADD CLASS BASED ON DATE
        li.classList.add(t.amount > 0 ? "plus" : "minus");

        // CREATE LIST ITEM
        li.innerHTML = `
            ${t.text}
            <span>RS.${t.amount}</span>
            <button onclick="removeTransaction(${index})">🗑️</button>
        `;

        list.appendChild(li);

        // CALCULATE INCOME AND EXPENSE
        if (t.amount > 0) income += t.amount;
        else expense += t.amount;
    });

    // TOTAL CURRENT BALANCE
    let total = income + expense;

    // UPDATE VALUES
    balance.innerText = "RS." + total;
    money_plus.innerText = "RS." + income;
    money_minus.innerText = "RS." + Math.abs(expense);

    balance.style.fontSize
    // SHOW MESSAGE BASED ON BALANCE
    if (total > 0) {
        message.innerText = "GREAT! YOU ARE IN PROFIT!🔥";
        message.style.color = "green";
        message.style.fontFamily="algerian";
    } else if (total < 0) {
        message.innerText = "OOPS! YOU ARE IN LOSS!⚠️";
        message.style.color = "red";
        message.style.fontFamily="algerian";
    } else {
        message.innerText = "";
    }

    // SAVE UPDATED DATA
    saveData();
}

// ADD NEW TRANSACTION
function addTransaction(e) {
    e.preventDefault();

    // STOP INPUTS EMPTY
    if (text.value.trim() === "" || amount.value.trim() === "") return;

    let transactions = getTransactions();

    // ADD NEW DATA
    transactions.push({
        text: text.value,
        amount: Number(amount.value)
    });

    // CLEAR INPUT FIELDS
    text.value = "";
    amount.value = "";

    // UPDATE UI
    updateUI();
}

// REMOVE TRANSACTION 
  function removeTransaction(index) {
    let transactions = getTransactions();

    // REMOVE ITEM
    transactions.splice(index, 1);

    updateUI();
}

// ADD EVENT LISTENERS
form.addEventListener("submit", addTransaction);
dateSelector.addEventListener("change", updateUI);

// UI UPDATE
updateUI();