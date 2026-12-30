const addForm = document.querySelector("#add-form");
const billAmountInput = document.querySelector("#Bill");
const percentageInput = document.querySelector("#tippercentage");
const amount = billAmountInput.value;
const tipPercentage = percentageInput.value;

addForm.addEventListener("submit", calculateTip);

if (Array.isArray(result)) {
resultOutput.textContent = `Tip Amount: $${result[0]}, Total Bill: $${result[1]}`;
} else {
resultOutput.textContent = result;
}

billAmountInput.addEventListener("keydown", function (event){
event.preventDefault();
  const amount = Number(billAmountInput.value);
const tipPercentage = Number(percentageInput.value);
  
  percentageInput.addEventListener("keydown", function (event)                               {
  if (event.key === "Enter") {
    calculate();
  }
});

function calculateTip(amount, tippercentage) {
 if (amount <= 0 || tippercentage < 0) {
  return "Please enter valid numbers";
}
const tipAmount = amount * (tippercentage / 100);
const totalBill = amount + tipAmount;
return[tipAmount, totalBill];
};
