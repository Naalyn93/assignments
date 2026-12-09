let customerName: string= "John Doe";
let creditScore:number = 700;
let income: number = 55000.0;
let isEmployed: boolean = true;
let debtToIncomeRatio: number = 35.0;

isEligibleForLoan(creditScore, income, isEmployed, debtToIncomeRatio, customerName);


function isEligibleForLoan(creditScore: number, income: number, isEmployed: boolean, debtToIncomeRatio: number, customerName: string) 
{
    if(creditScore >750)
    {
        console.log(`Loan will be approved for ${customerName} as the score is ${creditScore}`);
    }
 
    else if(creditScore <= 750 && creditScore >= 650)
        {
        console.log(`Loan will be approved for ${customerName} based on additional checks as the score is
        ${creditScore}`);
        
            if(income >50000)
                {
                     console.log(`Income is greater than 50000 for ${customerName} and loan will be considered based on additional checks`);

                     if(isEmployed == true)
                     {
                         console.log(`Loan will be approved for ${customerName} based on DTI ratio`);

                         if(debtToIncomeRatio < 40)
                         {
                            console.log(`Loan is approved for ${customerName} as all conditions are met and the debt to income ratio is ${debtToIncomeRatio}`);
                         }
                         else{
                            console.log(`Loan is not approved for ${customerName} as the debt to income ratio is ${debtToIncomeRatio}`);
                         }
                     }
                     else{
                        console.log(`Loan is not approved for ${customerName} as the person is not employed`);
                     }
                }            
            else{
            console.log(`Income is less than 50000 for ${customerName} and loan will be denied`);
                 }
                
        }      
    
    else
    {
        console.log(`Loan is not approved for ${customerName} as the credit score is ${creditScore}`);
    }
}


