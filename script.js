const addForm = document.querySelector("#add-form");
const billAmountInput = document.querySelector("#Bill");
const percentageInput = document.querySelector("#tippercentage");
const resultOutput = document.querySelector("#result");
const calculations = [];
const list = document.querySelector("#calculations");

addForm.addEventListener("submit", function(event) {
  event.preventDefault();
  if (percentageInput.value === "" || billAmountInput.value === "") {
    resultOutput.textContent = "Please enter valid numbers";
    return;
  }

  const amount = Number(billAmountInput.value);
  const tipPercentage = Number(percentageInput.value);
  const result = calculateTip(amount, tipPercentage);

  if (Array.isArray(result)) {
    resultOutput.textContent = `Tip Amount: $${result[0]}, Total Bill: $${result[1]}`;

    calculations.push({
      bill: Number(billAmountInput.value),
      percentage: Number(percentageInput.value),
      tip: result[0],
      total: result[1]
    });

    list.textContent = "";
    for (const calculation of calculations) {
      const calc = document.createElement("li");
      calc.textContent = `Bill: $${calculation.bill}, Percentage: ${calculation.percentage}%, Tip: $${calculation.tip}, Total: $${calculation.total}`;
      list.appendChild(calc);
    }
  } else {
    resultOutput.textContent = result;
  }
});

function calculateTip(amount, tipPercentage) {
  const inputs = [amount, tipPercentage];

  for (const value of inputs) {
    if (Number.isNaN(value) || value < 0) {
      return "Please enter valid numbers";
    }
  }

  if (amount <= 0) {
    return "Please enter valid numbers";
  }

  const tipAmount = amount * (tipPercentage / 100);
  const totalBill = amount + tipAmount;

  return [tipAmount, totalBill];
}
