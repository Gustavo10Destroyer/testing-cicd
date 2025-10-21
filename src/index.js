const Vector2 = require('./vector2');

let velocity = new Vector2(0, 1);
let position = new Vector2();
position.add(velocity);

console.log(position.unit.length());