const prompt = require("prompt-sync")({ sigint: true });

const hat = "^";
const hole = "O";
const fieldCharacter = "░";
const pathCharacter = "*";

class Field {
  constructor(field) {
    this.field = field;
    this.playerPosition = this.findPlayer();
  }
    static generateField(height, width, holePercentage) {
    const field = [];
    for (let i = 0; i < height; i++) {
      const row = [];
      for (let j = 0; j < width; j++) {
        const rand = Math.random();
        if (rand < holePercentage) {
          row.push(hole);
        } else {
          row.push(fieldCharacter);
        }
      }
      field.push(row);
    }
    // Place the hat
    const hatX = Math.floor(Math.random() * width);
    const hatY = Math.floor(Math.random() * height);
    field[hatY][hatX] = hat;
    const pathCharacterx = Math.floor(Math.random() * width);
    const pathCharactery = Math.floor(Math.random() * height);
    field[pathCharactery][pathCharacterx] = pathCharacter;
    return field;
  }
  runGame() {
    let playing = true;
    while (playing) {
      const direction = prompt("Which way? (w/a/s/d): ");
      this.move(direction);
      playing = this.checkStatus();
      this.print();
    }
  }

  print() {
    for (let row of this.field) {
      console.log(row.join("") + "\n");
    }
  }

  findPlayer() {
    for (let i = 0; i < this.field.length; i++) {
      const row = this.field[i];
      const playerIndex = row.indexOf(pathCharacter);
      if (playerIndex !== -1) {
        return { x: playerIndex, y: i };
      }
    }
    return null;
  }
  previousPosition() {
    const { x, y } = this.playerPosition;
    this.field[y][x] = fieldCharacter;
  }

  move(direction) {
    this.previousPosition();
    if (direction === "w") {
      this.playerPosition.y -= 1;
    } else if (direction === "s") {
      this.playerPosition.y += 1;
    } else if (direction === "a") {
      this.playerPosition.x -= 1;
    } else if (direction === "d") {
      this.playerPosition.x += 1;
    } else {
      console.log("Invalid input! Use 'w', 'a', 's', 'd' to move.");
    }
  }
  checkStatus() {
    const { x, y } = this.playerPosition;

    if (this.field[y][x] === undefined) {
      console.log("Game over! You moved out of bounds.");
      return false;
    } else if (this.field[y][x] === hole) {
      console.log("Game over! You fell into a hole.");
      return false;
    } else if (this.field[y][x] === hat) {
      console.log("Congratulations! You found your hat.");
      return false;
    } else {
      this.field[y][x] = pathCharacter; //update player position
      return true;
    }
  }
}
const newField = new Field(Field.generateField(10, 10, 0.2));
newField.print();
newField.runGame();