var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");

// Face
ctx.beginPath();
ctx.arc(150, 150, 100, 0, 2 * Math.PI);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 3;
ctx.stroke();

// Left eye
ctx.beginPath();
ctx.arc(115, 120, 8, 0, 2 * Math.PI);
ctx.fillStyle = "black";
ctx.fill();

// Right eye
ctx.beginPath();
ctx.arc(185, 120, 8, 0, 2 * Math.PI);
ctx.fill();

// U-shaped mouth
ctx.beginPath();
ctx.arc(150, 140, 55, 0.15 * Math.PI, 0.85 * Math.PI);
ctx.lineWidth = 5;
ctx.strokeStyle = "black";
ctx.stroke();