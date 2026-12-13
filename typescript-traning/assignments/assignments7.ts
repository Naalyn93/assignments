let sentence: string = "Java programming is fun and challenging";

let words = sentence.split(" ");
let totalWords = 0;

//Count the total number of words in the sentence.

for (let numberOfWords of words)
    {
        totalWords++;
}

console.log("Total number of words in the sentence is " + totalWords);

//Print the sentence words in reverse order.

let reverseString = sentence.split(" ").reverse();
console.log(reverseString);

//Convert the first character of each word to uppercase and print original sentence
let uppercaseSentence: string = "";
for (const word of words) {
    uppercaseSentence = uppercaseSentence + word.substring(0, 1).toUpperCase() + word.substring(1) + " ";
}
console.log("Uppercase Sentence is : " + uppercaseSentence.trim());