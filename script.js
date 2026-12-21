
function greet(name) {
  return "Hello, " + name + "!";
}

// Show message in browser
if (typeof document !== "undefined") {
  document.getElementById("message").textContent = greet("UCP students");
}

// Share function with Node.js tests
if (typeof module !== "undefined") {
  module.exports = { greet };
}
