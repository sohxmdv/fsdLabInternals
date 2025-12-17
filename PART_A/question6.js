function notBad(str) {

    // Find positions of 'not' and 'bad'
    let notIndex = str.indexOf("not");
    let badIndex = str.indexOf("bad");

    // Check if both exist and 'bad' comes after 'not'
    if (notIndex !== -1 && badIndex !== -1 && badIndex > notIndex) {

        // Replace 'not...bad' with 'good'
        return str.slice(0, notIndex) + "good" + str.slice(badIndex + 3);
    }

    // If condition not satisfied, return original string
    return str;
}

// Test cases
console.log(notBad("This dinner is not that bad!"));
console.log(notBad("This dinner is bad!"));
