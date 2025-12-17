function ticketCounter() {

    // This variable is in the outer function scope
    let tickets = 0;

    // Inner function forms a closure
    function bookTicket() {
        tickets++;
        console.log("Ticket booked. Total tickets:", tickets);
    }

    // Return inner function
    return bookTicket;
}

// Create closure
let book = ticketCounter();

// Call three times
book();
book();
book();
