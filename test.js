//1
function translate(str) {
    let res = "";
    let vowels = "aeiou";

    for (let ch of str) {
        if(!vowels.includes(ch) && ch !== " ") {
            res += ch + "o" + ch;
        } else {
            res += ch;
        }
    }

    return res;
}

console.log(translate("this is fun"));


//2
function monthConvertor() {
    
    let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "July", "Aug", "Sept", "Oct", "Nov", "Dec"];
    
    return function (num) {

        num = Number(num);

        if(isNaN(num) || num < 1 || num > 12) {
            return "Bad Number";
        }

        num = Math.floor(num);

        return months[num - 1];
    }
}

let getMonthName = monthConvertor();

console.log(getMonthName(1));
console.log(getMonthName(3.4));
console.log(getMonthName(17));
console.log(getMonthName("abc"));



//3
function studentDetails (usn, subjectCode, subjectName, cie, see) {

    let CIEMarks = cie;
    let SEEMarks = see;

    function totalMarks() {
        return CIEMarks + SEEMarks;
    }

    function displayDetails() {
        console.log("USN:" , usn);
        console.log("Subject Code:" , subjectCode);
        console.log("subject Name:", subjectName);
        console.log("Total Marks:", totalMarks());
    }

    return {
        displayDetails
    };
}

let Student = studentDetails("1MS23CS178", "CS507", "Full Stack Dev", 45, 47);

Student.displayDetails();



//4
function pluralize(noun, number) {

    if(number === 1) {
        return number + " " + noun;
    }
    else {
        return number + " " + noun + "s";
    }
}

console.log(pluralize("cat", 5));
console.log(pluralize("dog", 1));




//5
function countVowels(str) {

    let count = {a: 0, e: 0, i: 0, o: 0, u: 0};

    str = str.toLowerCase();

    for (let ch of str) {
        if(ch === "a") count.a++;
        else if (ch === "e") count.e++;
        else if (ch === "i") count.i++;
        else if (ch === "o") count.o++;
        else if (ch === "u") count.u++;
    }

    console.log("===Vowel Count===");
    console.log("a: ", count.a);
    console.log("e: ", count.e);
    console.log("i: ", count.i);
    console.log("o: ", count.o);
    console.log("u: ", count.u);

}
countVowels("Le Tour de France");


//6
function notBad(str) {

    let notIndex = str.indexOf("not");
    let badIndex = str.indexOf("bad");

    if(notIndex !== -1 && badIndex !== -1 && badIndex > notIndex) {
        return str.slice(0, notIndex) + "good" + str.slice(badIndex + 3);
    }

    return str;
}

console.log(notBad("This dinner is not that bad!"));
console.log(notBad("This dinner is bad!"));










//9
let sum = function(a, b) {
    return a + b;
}

let evenOdd = function(num) {
    if(num % 2 === 0) {
        return "Even";
    } else{
        return "Odd";
    }
}

let a = 10, b = 5;
let number = 7;

console.log("Sum of " + a + " and " + b + " is: ", sum(a, b));
console.log(number + " is " + evenOdd(number));




//10
function ticketCounter() {

    let tickets = 0;

    function bookTicket() {
        tickets++;
        console.log("Ticket booked. Total tickets: ", tickets);
    }

    return bookTicket;
}

let book = ticketCounter();

book();
book();
book();