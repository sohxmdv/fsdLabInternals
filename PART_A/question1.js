function translate(str) {
    let result = "";
    let vowels = "aeiou";

    for (let ch of str) {

        // Check if the character is NOT a vowel and NOT a space
        // i.e., it is a consonant
        if (!vowels.includes(ch) && ch !== " ") {
            result += ch + "o" + ch;
        } else {
            result += ch;
        }
    }

    return result;
}

console.log(translate("this is fun"));