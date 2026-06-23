const graph = document.getElementById("graph");
const ctx = graph.getContext("2d");

const input = document.getElementById("input");
const runBtn = document.getElementById("run");

let isRunning = false;

let xOffset = 0;
let yOffset = 0;

let pixelsPerCoord = 50;

let xCount = 0;
let yCount = 0;


let functionText = "Math.log10(x)"; //"Math.sin(Math.PI * x/2)";

function parseEquation(str){
  str = " " + str.replace(/\s/g, ""); // remove white space
  const regex = /(?<=( |\+|-|\*|\/))(sin|cos|tan)/gi; // trig functions
  
  
  str = str.replace(regex, function(match){
    switch (match) {
      case 'sin':
        return "Math.sin";
      case 'cos':
        return "Math.cos";
      case 'tan':
        return "Math.tan";
    }
  });
  
  return str;
}

function parseMath(str, args) {
  const keys = Object.keys(args);
  const values = Object.values(args);
  /*
  let argsString = "";
  for (i = 0; i < values.length; i++){
    argsString += `let ${keys[i]} = ${values[i]};`;
  }
  */
  
  return Function(...keys, `'use strict'; return (${str});`)(...values);
}



function drawPoint(x, y, color){
  ctx.fillStyle = color;
  ctx.fillRect(x, y, 2, 2);
}

function drawFunction(){
  const xCount = Math.floor(window.innerWidth/pixelsPerCoord);
  const yCount = Math.floor(window.innerHeight/pixelsPerCoord);
  
  const iCount = Math.floor(Math.max(xCount, yCount));
  
  //for (i = -5 * 100; i <= 5 * 100; i++){
  for (i = -iCount; i <= iCount; i+= 1/(pixelsPerCoord * 20)){
    if (i == 0){ continue; }
    
    let x = i;
    let y = parseMath(functionText, {"x": x}); // 3 * x;
    
    
    drawPoint(window.innerWidth/2 - 1 + x * pixelsPerCoord, window.innerHeight/2 - 1 - y * pixelsPerCoord, "black");
  }
}

function drawAxis(color){
  ctx.fillStyle = color;
  ctx.fillRect(0, window.innerHeight/2 - 1, window.innerWidth, 2);
  
  ctx.fillRect(window.innerWidth/2 - 1, 0, 3, window.innerHeight);
}

function drawGrid(color){
  ctx.fillStyle = color;
  
  const xCount = Math.floor(window.innerWidth/pixelsPerCoord);
  const yCount = Math.floor(window.innerHeight/pixelsPerCoord);
  
  const iCount = Math.floor(Math.max(xCount, yCount)/2);
  
  //for (i = -5; i <= 5; i++){
  for (i = -iCount; i <= iCount; i++){
    if (i == 0){ continue; }
    
    if (-yCount <= i && i <= yCount){
      ctx.fillRect(0, window.innerHeight/2 + (i * pixelsPerCoord), window.innerWidth, 0.2); // y
    }
    
    if (-xCount <= i && i <= xCount){
      ctx.fillRect(window.innerWidth/2 + (i * pixelsPerCoord), 0, 0.2, window.innerHeight); // x
    } 
  }
}

setInterval(function(){
  if (!isRunning) { return; }
  
  drawGrid("Gray");
  drawAxis("black");
  
  drawFunction("black");
}, 100);

function updateWindow(){
  graph.width = window.innerWidth - 4;
  graph.height = window.innerHeight - 4;
}

window.addEventListener("resize", (e) => {
  updateWindow();
});

runBtn.addEventListener("mouseup", e => {
  functionText = input.value;

  functionText = parseEquation(functionText);
  
  isRunning = !isRunning;

  runBtn.value = (isRunning) ? "stop" : "run";
  runBtn.setAttribute("data-is-runing", isRunning);
  
  if (isRunning){
    ctx.clearRect(0, 0, graph.width, graph.height);
  }
});

function updateWindow(){
  graph.width = window.innerWidth - 4;
  graph.height = window.innerHeight - 4;
}

window.addEventListener("resize", (e) => {
  updateWindow();
});

updateWindow();