Problem: I want to calculate tips

1. The request 
2. Questions to ask (with the answers)
3. Inputs
4. Steps
5. Outputs
6. Test cases (input row, expected result, why)
7. Pseudocode


The Request: Build a tip calculator that calculates tips based on custom percentages. 

Questions?
How much is the bill? User enters manually 
Tip percentage: Do you want users to choose from preset percentages (such as 15%, 18%, and 20%), or enter their own percentage? Own percentage
Should the bill be split or just one person? 1 person
What should the calculator display? Amount, total bill including tip.
Should the calculator prevent empty, negative, or non-number entries? Yes display an error message


Inputs: Bill amount, tip percentage (custom),

Steps: Calculate the tip amount, add the tip to original bill
Outputs: Tip amount, total bill including tip, error message for invalid entries

Test cases
$100 10% (check custom amount) $10 tip $110 total 
$200 10% (check amount increase) $20 tip $220 total
$100 -15% (check invalid percent) Error message for valid number because cannot be 0 people


Pseudocode: 

GET bill amount
GET tip percentage

IF bill amount is less than or equal to 0
   OR tip percentage is less than 0:

   DISPLAY "Please enter valid numbers."
   STOP

SET tip amount = bill amount * (tip percentage / 100)

SET total bill = bill amount + tip amount

PRINT  tip amount (formatted to 2 decimal places)

PRINT total bill (formatted to 2 decimal places)
