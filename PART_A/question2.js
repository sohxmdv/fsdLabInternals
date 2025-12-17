function monthConverter() {

    // Outer function variable (this will be remembered)
    let months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    // Inner function (closure)
    return function (num) {
        // Convert input to number
        num = Number(num);

        // Check for invalid input
        if (isNaN(num) || num < 1 || num > 12) {
            return "Bad Number";
        }
        
        // Remove decimal part
        num = Math.floor(num);
        // Return month name (array index starts from 0)
        return months[num - 1];
    };
}

// Create closure
let getMonthName = monthConverter();

// Test cases
console.log(getMonthName(1));     // January
console.log(getMonthName(5.8));   // May
console.log(getMonthName(13));    // Bad Number
console.log(getMonthName("abc")); // Bad Number
