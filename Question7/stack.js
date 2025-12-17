let stack = [];

function push(element) {
    stack.push(element);
}

function pop() {
    return stack.pop();
}

function display() {
    console.log("Stack:", stack);
}

// Export functions
module.exports = { push, pop, display };
