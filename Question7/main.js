// main.js

const stack = require("./stack");
const queue = require("./queue");

// Stack operations
stack.push(10);
stack.push(20);
stack.push(30);
stack.display();
console.log("Popped:", stack.pop());
stack.display();

// Queue operations
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
queue.display();
console.log("Dequeued:", queue.dequeue());
queue.display();
