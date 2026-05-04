let colors = ["Red", "Blue", "Green"];

colors.map((color) => {
    console.log(color);
});

// console.log(colors);
console.log(colors.map((color) => color.toUpperCase()));
console.log(colors[0]);
console.log(colors[1]);
console.log(colors[2]);

colors.push("Yellow");
console.log(colors[3]);