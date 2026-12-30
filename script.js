
const addForm = document.querySelector("#add-form");
const billAmountInput = document.querySelector("#Bill");
const percentageInput = document.querySelector("#tippercentage");
const resultOutput = document.querySelector("#result");

addForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const amount = Number(billAmountInput.value);
  const tipPercentage = Number(percentageInput.value);

  const result = calculateTip(amount, tipPercentage);

  if (Array.isArray(result)) {
    resultOutput.textContent = `Tip Amount: $${result[0].toFixed(2)}, Total Bill: $${result[1].toFixed(2)}`;
  } else {
    resultOutput.textContent = result;
  }
});

function calculateTip(amount, tipPercentage) {
  if (
    amount <= 0 ||
    tipPercentage < 0 ||
    Number.isNaN(amount) ||
    Number.isNaN(tipPercentage)
  ) {
    return "Please enter valid numbers";
  }

  const tipAmount = amount * (tipPercentage / 100);
  const totalBill = amount + tipAmount;

  return [tipAmount, totalBill];
}
