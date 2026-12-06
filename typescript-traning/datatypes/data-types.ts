//Syntax to store data :

//Declaration  Variable : Datatype = Data ;

//In TypeScript, also, there are two different categories of data types. 

//1. Primitive data types 
//2. Non-primitive data types 



/*******************************************
 ********* Primitive data types **********
 *******************************************/

//number => The data type that can store numbers with decimals or without decimals is called the number data type. 
//Numbers must be stored without any quotations. 
let num1: number = 10;
let num2: number = 10.5; //decimal number

// num1 ="Bharath Reddy";

console.log(num1);
console.log(typeof num1);
console.log(num2);
console.log(typeof num2);


//string => The data type that can store a collection of characters or text values 
//String values must be stored with quotations: either single quotes, double quotes, or backticks. 

let firstName: string = "Sarath";
let lastName: string = 'Yadav';

console.log(firstName);
console.log(typeof firstName);
console.log(lastName);
console.log(typeof lastName);

//Backticks will be used to store the dynamic string. 

//normal string concatenation
console.log("Employee first name is " + firstName + ", and last name is " + lastName);

//dynamic string using backticks
console.log(`Employee first name is ${firstName}, and last name is ${lastName}`);


//boolean => Boolean data type represents the result of a condition in the form of true or false. 
let result: boolean = 10 > 5;
console.log(result);
console.log(typeof result);

//undefined => `undefined` represents a variable that has been declared but not assigned to any value yet. 
let empAge: undefined;
console.log(empAge);

//null => `null` represents a variable that has been declared and assigned to a `null` value intentionally. 
let empSalary: null = null;
console.log(empSalary);


//union (|) : Represents more than one data type within the same variable. 
let address: string | number | boolean;

address = "hyderabad";
address = 500081;
address = true;


//any : `any` represents that any data type is allowed. Basically, we are removing the type safety from TypeScript. 

let empAddress: any;

empAddress = "hyderabad";
empAddress = 500081;
empAddress = true;


/*******************************************
 ********* Non-Primitive data types ********
 *******************************************/

//object => Object data type represents a collection of key-value pairs stored together. 
//An object can hold different types of data together at one place. 

interface empInfo {
    "id": number,
    "name": string,
    "visa": boolean,
    "address": {
        "city": string,
        "zip": number
    }
}

let empData: empInfo = {
    "id": 1234,
    "name": "Bharath",
    "visa": false,
    "address": {
        "city": "Hyd",
        "zip": 500081
    }
}

console.log(empData);

console.log(empData.name);
console.log(empData.address.city);

console.log(empData["name"]);
console.log(empData["address"]["city"]);

//Array => Array data type can represent a collection of values stored together. 

let fruits: string[] = ["Apple", "Banana", "Orange"];
let prices: number[] = [100, 200, 150];
let fruitsAndPrices: (string | number)[] = ["Apple", 100, "Banana", 200, "Orange", 150];

console.log(fruitsAndPrices[2]);
console.log(fruitsAndPrices[3]);

//Tuple => A tuple is an ordered array. 

//Problem Statement : I want to store employee name, employee ID, and visa status within the array. 

//Normal Array
let empArray: (string | number | boolean)[] = [1234, "Bharath", true];

//tuple
let empTuple: [string, number, boolean] = ["Bharath", 1234, true];


//Function => A function is nothing but a block of code or a collection of statements written together to complete a specific task. 


//1. Identify the duplicate code and separate the same from the actual program. 
//2. Copy the duplicate code and add it inside the block or curly braces. 
//3. Update unique name along with the keyword function to each and every block. 



function launchBrowserAndLogin(browser: string): void { //void represents no data returned / I don't want to store any data in this function variable. 
    console.log(`Launch the ${browser} Browser`);
    console.log("Enter the URL: https://www.uat.icici.com/");
    console.log("Enter the username as 'Bharath' and password as 'Bharath@123'");
    console.log("Click on the login button");
}

function loginAndGetBalance(browser: string, url: string, username: string, password: string): number {
    console.log(`Launch the ${browser} Browser`);
    console.log(`Enter the URL: ${url}`);
    console.log(`Enter the username as '${username}' and password as '${password}'`);
    console.log("Click on the login button");
    console.log("Navigate to the account balance page");
    let accountBalance: number = 100000; //local variable    
    return accountBalance;
}

function logoutAndCloseBrowser(): void {
    console.log("Logout from the application");
    console.log("Close the browser");
}

function getAccountBalance(): number {
    console.log("Navigate to the account balance page");
    let accountBalance: number = 100000; //local variable    
    return accountBalance;
}

function getAccountInfo(): (string | number)[] {
    console.log("Navigate to the account balance page");
    let accountInfo: (string | number)[] = ["Bharath", "Savings", 100000]; //local variable
    return accountInfo; //return is jumping statement (Whenever the compiler executes the `return` keyword, that is going to be the last line of execution. After that, it is not at all going to execute any more lines. )
}


//Calling functions 
launchBrowserAndLogin("Chrome");
let balance = loginAndGetBalance("Chrome", "https://www.uat.icici.com/", "Bharath", "Bharath@123");
console.log(`Account Balance: ${balance}`);
logoutAndCloseBrowser();

//ES6 Datatypes (Set, Map, Date)

//Set =>  Set represents a collection of unique values. 
//Map =>  Map represents a collection of key-value pairs. 
//Date => Date represents a specific point in time. 

//Set =>  Set represents a collection of unique values. 
let empIds: Set<number> = new Set();
empIds.add(1234);
empIds.add(1235);
empIds.add(1236);
empIds.add(1234);

console.log(empIds);

//Map =>  Map represents a collection of key-value pairs. 

let empDataMap: Map<string, number | string | boolean> = new Map();
empDataMap.set("id", 1234);
empDataMap.set("name", "Bharath");
empDataMap.set("visa", false);

console.log(empDataMap);