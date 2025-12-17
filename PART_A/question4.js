function pluralize(noun, number) {

    // If number is exactly 1, return singular form
    if (number === 1) {
        return number + " " + noun;
    }

    // For all other numbers, return plural form
    return number + " " + noun + "s";
}

// Test cases
console.log(pluralize("cat", 5));   // 5 cats
console.log(pluralize("dog", 1));   // 1 dog
