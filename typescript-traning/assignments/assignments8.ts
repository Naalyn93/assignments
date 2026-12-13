let  paragraph: string = "Java is a popular programming language. Java is used for webdevelopment, mobile applications, and more.";

let eachWord = paragraph.split(" ");
let totalOccurances = 0;

//Find total number of occurrences and print the count
for(let word of eachWord)
{
    if(word == "Java")
        totalOccurances++;
    
}

console.log("Word Java is displayed " +totalOccurances+ " times");

//Print Indexes of the word
for(let i=0; i<eachWord.length; i++)
{
    if(eachWord[i]! === "Java")
    console.log("Java is in the index of" + i);
}
