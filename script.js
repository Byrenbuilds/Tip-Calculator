function calculateTip(amount, tippercentage) {
 if (amount <= 0 || tippercentage < 0) {
  return "Please enter valid numbers";
}
const tipAmount = amount * (tippercentage / 100);
const totalBill = amount + tipAmount;
return[tipAmount, totalBill];
};
