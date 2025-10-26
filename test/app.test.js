const test = require("node:test");
const assert = require("node:assert");
const greet = require("../app");
test("greet returns the correct greeting", () => {
  // AAA
  /*
    A -> Arrange
    A -> Act
    A -> Assert
    */
  const expected = "Hello world!";
  const actual = greet("world");
  console.log(greet("world"));
  assert.strictEqual(expected, actual);
});
