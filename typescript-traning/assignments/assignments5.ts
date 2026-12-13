//Storing the values in the table
const empData : Map<String, number[]> = new Map();
empData.set("Alice Johnson", [75000, 5.1, 4.2]);
empData.set("Bob Smith", [68000, 3.2, 3.8]);
empData.set("Carol Davis", [82000, 7.1, 4.5]);
empData.set("David Brown", [90000, 10.2, 2.5]);
empData.set("Alice Johnson", [60000, 2.4, 3.5]);

//To store the hike percentage of each employee
const hikeMap: Map<string, number> = new Map();

for (const key of empData.keys())
{
    const data = empData.get(key);
    const baseSalary = data[0];
    const exp = data[1];
    const rating = data[2];

    const hikePercentage = calculateHike(baseSalary, exp, rating);
    hikeMap.set(key, hikePercentage);

}

console.log("Hike percentage of each Employee:");
console.log(hikeMap);

function calculateHike(baseSalary: number, exp:number, rating:number)
{
    let bonus: number = 0;
    let reward: number = 0;
    let variablePayPercentage = 0;

    if(rating>=4.0)
    {
        variablePayPercentage=15;
        bonus=1500;
    }
    else if(rating>=3 && rating<4)
    {
        variablePayPercentage=10;
        bonus=1200;
    }
    else{
        variablePayPercentage=3;
        bonus=300;
    }

    if(exp>5)
        reward = 5000;


    let hike = (baseSalary * variablePayPercentage) / 100 + bonus + reward;
    let hikepercent = (hike/baseSalary)*100;

    return hikepercent;



}






