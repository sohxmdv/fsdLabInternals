let queue = [];

function enqueue(element) {
    queue.push(element);
}

function dequeue() {
    return queue.shift();
}

function display() {
    console.log("Queue:", queue);
}

// Export functions
module.exports = { enqueue, dequeue, display };
