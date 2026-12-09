let transactionAmount: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

let credittransaction = 0;
let debittransaction = 0;
let totalCreditAmount = 0;
let totalDebitAmount = 0;
let totalBalance = 0;
let suspiciousTransaction = 0;

for(let eachAmount of transactionAmount)
    {
        if(eachAmount > 0)
        {
            totalCreditAmount += eachAmount;
            credittransaction++;
        }
                        
        else
        {
            totalDebitAmount += eachAmount;
            debittransaction++;
        }
            
    }   

//1. Print total number of credit and debit transactions completed
console.log("Total Credit Transaction : "+credittransaction);
console.log("Total Debit Transaction : "+debittransaction);

//2. Print the total amount credited and debited in account
console.log("Total Credit Amount : "+totalCreditAmount);
console.log("Total Debit Amount : "+totalDebitAmount);

//3. Print total amount remaining at the end in Bank Account
totalBalance = totalCreditAmount + totalDebitAmount;
console.log("Total Balance : "+totalBalance);

//4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debi Transaction with Amount” 

for(let eachAmount of transactionAmount)
    {
        if(eachAmount > 10000 || eachAmount < -10000)
        {
            console.log("Suspicious credit/ debit Transaction with Amount");
        }
    }   

//5. Print total number of suspicious transactions
for(let eachAmount of transactionAmount)

    if(eachAmount > 10000 || eachAmount < -10000)
        {
            suspiciousTransaction++;
        }
        
console.log("Total Suspicious Transaction : "+suspiciousTransaction);







