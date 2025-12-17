function vowelCount(str) {

    // Initialize count for each vowel
    let count = {
        a: 0,
        e: 0,
        i: 0,
        o: 0,
        u: 0
    };

    // Convert string to lowercase for easy comparison
    str = str.toLowerCase();

    // Loop through each character
    for (let ch of str) {
        if (ch === 'a') count.a++;
        else if (ch === 'e') count.e++;
        else if (ch === 'i') count.i++;
        else if (ch === 'o') count.o++;
        else if (ch === 'u') count.u++;
    }

    // Display result
    console.log("Vowel Count:");
    console.log("a:", count.a);
    console.log("e:", count.e);
    console.log("i:", count.i);
    console.log("o:", count.o);
    console.log("u:", count.u);
}

// Example input
vowelCount("Le Tour de France");
