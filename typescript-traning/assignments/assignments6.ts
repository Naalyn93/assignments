
calculatePrime(7);
calculatePrime(25);
calculatePrime(1);

function calculatePrime(n: number){
let prime: boolean = true;

{
    if(n<=1)
    {
        console.log(`${n} is not a prime number`);
        return;
    }
    
    for(let i=2; i<n; i++)
    {
        if(n%i === 0){
        prime = false;
        break;}
    }

    if(prime){
        console.log(n + "is a prime number");}
    else
        {console.log(n + " is not a prime number");}

        
}
}
