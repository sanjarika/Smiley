# Ex07 Smiley Drawing using HTML5 Canvas

## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

```
index.html
<!DOCTYPE html>
<html>
<head>
    <title>Smiley</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <canvas id="myCanvas" width="300" height="300"></canvas>

    <script src="script.js"></script>

</body>
</html>
```
```
 script.js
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
```
```
 style.css
body {
    background-color: white;
    text-align: center;
    margin-top: 50px;
}

canvas {
    border: 1px solid black;
}
```

## OUTPUT

<img width="1898" height="926" alt="Screenshot 2026-12-07 205755" src="https://github.com/user-attachments/assets/ea3741ca-38a1-4806-b22e-8508122abd37" />


## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
