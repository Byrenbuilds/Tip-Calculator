Problem: I want to calculate tips

1. The request 
2. Questions to ask (with the answers)
3. Inputs
4. Steps
5. Outputs
6. Test cases (input row, expected result, why)
7. Pseudocode


The Request: Build a tip calculator that calculates tips based on preset or custom percentages and splits the bill evenly among multiple people. 

Questions?
How much is the bill? User enters manually 
Tip percentage: Do you want users to choose from preset percentages (such as 15%, 18%, and 20%), or enter their own percentage? Both
Should the bill be split or just one person? Multiple people evenly
What should the calculator display? Amount, total bill including tip.
Should the calculator prevent empty, negative, or non-number entries? Yes display an error message


Inputs: Bill amount, tip percentage (preset or custom), number of people sharing bill

Steps: Calculate the tip amount, add the tip to original bill, Divide by total number of people
Outputs: Tip amount, total bill including tip, amount each person owes, error message for invalid entries

Test cases
$100 10% 2 people(check using the preset) $10 tip $110 total $55 each person
$100 16% 2 people (check custom amount) $16 tip $116 total $58 each person
$100 15% 0 people (check invalid people) Error message for valid number because cannot be 0 people


Pseudocode: 

GET bill amount
GET tip percentage
GET number of people

IF bill amount is less than or equal to 0
   OR tip percentage is less than 0
   OR number of people is less than 1:

   DISPLAY "Please enter valid numbers."
   STOP

SET tip amount = bill amount * (tip percentage / 100)

SET total bill = bill amount + tip amount

SET per person amount = total bill / number of people

PRINT  tip amount (formatted to 2 decimal places)

PRINT total bill (formatted to 2 decimal places)
PRINT per person amount (formatted to 2 decimal places)
