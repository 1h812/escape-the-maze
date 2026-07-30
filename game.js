var upPressed = false;
var downPressed = false;
var leftPressed = false;
var rightPressed = false;

var playerMoving = false;
var playerFrame = 0;
var spriteRow = 0;

var frameCounter = 0;
var frameSpeed = 8;

var spriteColumns = 10;
var spriteRows = 3;


var doorUnlocked = false;
var hitCooldown = 0;
var menuBackgroundImg;
var wallImg;
var doorImg;
var door2Img;
var doorOpenImg;
var trophyImg;

var doorUnlockedImg;

var enemyImg;
var heartImg;

var doorFrameWidth = 800;
var doorFrameHeight = 4000;
var coinSound;
var doorSound;
var loseSound;
var backgroundSound;
var winnerSound;

var damageFlash = 0;
var nextColumn;
var nextRow;
var playerSize=20;
var playerRadius=playerSize/2;
var gameState = "MENU";
var win=false;
var totalCoins=0;
var levelComplete=false;
var score=0;
var collectedCoins=0;
var lives=3;

var speed=0.5;
var gameOver=false;
var level=1;

var tileSize;
var x;
var y;

var row=0;
var column=0;
var playerRow;
var playerColumn;
var nextX;
var nextY;


var enemies=[];

//1=wall
//2=end/goal
//3=coins
//4=enemy/ghost

var maze = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,0,0,0,3,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,3,1,1,1,0,1,1,1,1,0,0,3,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],

];
var maze2 = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,0,0,0,3,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,3,1,1,1,0,1,1,1,1,0,0,3,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
   
];

var maze3 = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,3,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,0,0,0,3,1,1,1,0,3,0,4,0,3,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,0,0,1,1,1,0,0,3,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,2,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
   
];

var maze4 = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,0,4,0,4,0,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,0,0,0,3,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,3,1,1,1,0,1,1,1,1,0,0,3,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,3,0,4,0,0,0,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,2,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
   
];
var maze5= [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,0,0,0,0,3,1,1,1,1,0,0,0,0,0,0,0,0,0,3,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,3,1,1,1,0,1,1,1,1,0,0,3,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,3,0,4,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
   
];

var originalMaze;

var wallImg;
var enemyImg;
var playerSprite;

function preload(){

  console.log("PRELOAD START");

  wallImg = loadImage("wall.png");

  enemyImg = loadImage(
    "enemy.png",
    function(){
      console.log("Enemy image loaded");
    },
    function(){
      console.log("Enemy image failed");
    }
  );

  playerSprite = loadImage("playerSprite.png",
    function(){
      console.log("Player image loaded");
    },
    function(){
      console.log("Player image failed");
    }
  );

    doorImg = loadImage("door.png");

    doorOpenImg = loadImage("door2.png");



coinImg = loadImage("coin.png");

coinSound = loadSound("coin.mp3");

doorSound = loadSound("door.mp3");

loseSound = loadSound("lose.mp3");

backgroundSound = loadSound("background.mp3");

winnerSound = loadSound("winner.mp3");

heartImg = loadImage("heart.png");

menuBackgroundImg = loadImage("background.png");

trophyImg = loadImage("trophy.png");

}




function setup(){

  createCanvas(windowWidth, windowHeight);


  // Stop browser scrolling with arrow keys
  document.body.style.overflow = "hidden";

  window.addEventListener("keydown", function(e){

    if(
      e.key === "ArrowUp" ||
      e.key === "ArrowDown" ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight"
    ){
      e.preventDefault();
    }

  }, {passive:false});


  tileSize = min(
    width / maze[0].length,
    height / maze.length
  );

  x = tileSize + tileSize/2;
  y = tileSize + tileSize/2;


  textAlign(CENTER,CENTER);


  for(let row=0; row<maze.length; row++){

    for(let column=0; column<maze[row].length; column++){

      if(maze[row][column]==3){
        totalCoins++;

      }

    }

  }
var playerDisplaySize;
var enemyDisplaySize;
var coinDisplaySize;
var heartDisplaySize;

  originalMaze = maze.map(function(row){
    return row.slice();
  });


  if(level>=3){
    findEnemies();
  }

 

}

function startMusic(){

  if(!backgroundSound.isPlaying()){

    backgroundSound.setVolume(0.25);
    backgroundSound.loop();

  }

}

function findEnemies(){

  enemies=[];

  for(let row=0; row<maze.length; row++){

    for(let column=0; column<maze[row].length; column++){

      if(maze[row][column]==4){

        let enemyType;
        let pathLength=0;


        // Horizontal path
        if(
          maze[row][column-1]==0 ||
          maze[row][column+1]==0
        ){

          enemyType=1;

          // Count horizontal space
          let left=column-1;
          let right=column+1;

          while(left>=0 && maze[row][left]==0){
            pathLength++;
            left--;
          }

          while(right<maze[row].length && maze[row][right]==0){
            pathLength++;
            right++;
          }

        }


        // Vertical path
        else if(
          maze[row-1][column]==0 ||
          maze[row+1][column]==0
        ){

          enemyType=2;

          // Count vertical space
          let up=row-1;
          let down=row+1;

          while(up>=0 && maze[up][column]==0){
            pathLength++;
            up--;
          }

          while(down<maze.length && maze[down][column]==0){
            pathLength++;
            down++;
          }

        }


        // Speed based on path length
        let enemySpeed = map(pathLength, 1, 10, 0.1, 0.5);


        enemies.push({

          x: column * tileSize + tileSize/2,
          y: row * tileSize + tileSize/2,

          speed: enemySpeed,

          direction:1,

          type:enemyType

        });

      }

    }

  }

}

function drawWall(x,y){

  if(wallImg){

    image(
      wallImg,
      x,
      y,
      tileSize,
      tileSize
    );

  }else{

    console.log("wallImg is missing");

  }

}


function moveEnemies(){

for(let enemy of enemies){


if(enemy.type==1){

// Horizontal movement
enemy.x += enemy.speed * enemy.direction;


var enemyColumn=floor(enemy.x/tileSize);
var enemyRow=floor(enemy.y/tileSize);


if(
maze[enemyRow][enemyColumn+1]==1 ||
maze[enemyRow][enemyColumn-1]==1
){

enemy.direction *= -1;

}


}



if(enemy.type==2){

// Vertical movement

enemy.y += enemy.speed * enemy.direction;


var enemyColumn=floor(enemy.x/tileSize);
var enemyRow=floor(enemy.y/tileSize);


if(
maze[enemyRow+1][enemyColumn]==1 ||
maze[enemyRow-1][enemyColumn]==1
){

enemy.direction *= -1;

}


}


}

}
function restartGame(){

  if(maze[playerRow][playerColumn]==2){

    level++;
    doorUnlocked = false;

    collectedCoins=0;
    score=0;

    x = 1 * tileSize + tileSize/2;
    y = 1 * tileSize + tileSize/2;


    if(level==2){

      maze = maze2.map(function(row){
        return row.slice();
      });

    }


    if(level==3){

      maze=maze3.map(function(row){
        return row.slice();
      });
      findEnemies();

    }


    if(level==4){

      maze=maze4.map(function(row){
        return row.slice();
      });
        findEnemies();
    }

    if(level==5){
      maze=maze5.map(function(row){
        return row.slice();
      });
      findEnemies();
    }


    console.log(level);

  }

  countCoins();

}
function reset(){

enemies=[];

score=0;
collectedCoins=0;

lives = 3;   // refill hearts


gameOver=false;
win=false;


level=1;


maze = originalMaze.map(function(row){
    return row.slice();
});


x = 1 * tileSize + tileSize/2;
y = 1 * tileSize + tileSize/2;


// Stop lose sound
if(loseSound.isPlaying()){
    loseSound.stop();
}

if(winnerSound.isPlaying()){
    winnerSound.stop();
}

// Stop background music
backgroundSound.stop();


countCoins();

}

function drawMobileControls(){

var buttonSize = 60;

var centerX = width - 120;
var centerY = height - 120;


// Button circles
fill(255,150);

ellipse(centerX, centerY - 70, buttonSize); // UP
ellipse(centerX, centerY + 70, buttonSize); // DOWN
ellipse(centerX - 70, centerY, buttonSize); // LEFT
ellipse(centerX + 70, centerY, buttonSize); // RIGHT


// Arrows
fill(0);
textSize(30);

text("▲", centerX, centerY - 70);
text("▼", centerX, centerY + 70);
text("◀", centerX - 70, centerY);
text("▶", centerX + 70, centerY);

}

function countCoins(){
   totalCoins=0;

for(let row=0;row<maze.length;row++){

  for(let column=0;column<maze[row].length;column++){

    if(maze[row][column]==3){

      totalCoins++;
    }
  }
}

}


function draw(){

background(20);


if(gameState=="MENU"){

    drawMenu();
    return;

}


if(gameState=="PLAYING"){

startMusic();

}

if(hitCooldown > 0){
  hitCooldown--;
}


for(let row=0;row<maze.length;row++){
    
    for(let column=0;column<maze[row].length;column++){



if(maze[row][column]==1){

    drawWall(
        column*tileSize,
        row*tileSize
    );

}
if(maze[row][column]==2){

  imageMode(CENTER);

  var doorX = column * tileSize + tileSize/2;
  var doorY = row * tileSize + tileSize/2;


  if(doorUnlocked){

    // unlocked door
  image(
  doorOpenImg,
  doorX,
  doorY,
  tileSize,
  tileSize
);

  }else{

    // locked door
    image(
      doorImg,
      doorX,


      doorY,
      tileSize,
      tileSize
    );

  }


  imageMode(CORNER);

}



if(maze[row][column]==3){

  imageMode(CENTER);

  // Spin effect
  var spin = abs(sin(frameCount * 0.1));

  var coinWidth = tileSize * 0.6 * spin;
  var coinHeight = tileSize * 0.6;


  // Floating/bounce effect
  var bounce = sin(frameCount * 0.1) * 3;


  // Glow effect
  noStroke();
  fill(255, 215, 0, 80);
  ellipse(
    column * tileSize + tileSize/2,
    row * tileSize + tileSize/2 + bounce,
    tileSize * 0.8
  );


  // Coin image
  image(
    coinImg,
    column * tileSize + tileSize/2,
    row * tileSize + tileSize/2 + bounce,
    coinWidth,
    coinHeight
  );


  imageMode(CORNER);


}
    

}
      fill(255,255,0);
textSize(36);
text("Maze Explorer", width/2,40);

 if(collectedCoins < totalCoins){

    fill(255);
    textSize(20);
    text("Collect all coins!", width/2,80);

}else{

    fill(0,255,0);
    text("Exit Unlocked!",width/2,80);

}



moveEnemies();
//player
//player animation

imageMode(CENTER);

var frameWidth = playerSprite.width / spriteColumns;
var frameHeight = playerSprite.height / spriteRows;


image(
  playerSprite,
  x,
  y,
  tileSize * 0.8,
  tileSize * 0.8,

  playerFrame * frameWidth,
spriteRow * frameHeight,
  frameWidth,
  frameHeight
);

imageMode(CORNER);


//enemy
for(let enemy of enemies){

    image(
        enemyImg,
        enemy.x - tileSize/2,
        enemy.y - tileSize/2,
        tileSize,
        tileSize
    );

}

for(let enemy of enemies){

  var distance = dist(x,y,enemy.x,enemy.y);

if(distance < playerRadius + tileSize * 0.35 && hitCooldown <= 0){
if(!gameOver){

// Stop background music
if(backgroundSound.isPlaying()){
  backgroundSound.stop();
}


// Play lose sound
loseSound.setVolume(0.2);
loseSound.play();


// Restart background music after 3 seconds
setTimeout(function(){

  if(!gameOver && gameState=="PLAYING"){

    if(!backgroundSound.isPlaying()){
      backgroundSound.loop();
    }

  }

},3000);


  lives--;
  hitCooldown = 120;

  damageFlash = 150;

  // Respawn player
  x = tileSize + tileSize/2;
  y = tileSize + tileSize/2;


  if(lives <= 0){

    gameOver=true;
    backgroundSound.stop();

  }

}

  }

}



  

   
nextX=x;
nextY=y;

if(!win&& !gameOver){
playerMoving = false;


if(keyIsDown(RIGHT_ARROW)||rightPressed){
    nextX += speed;
    playerMoving = true;
}

if(keyIsDown(LEFT_ARROW)||leftPressed){
    nextX -= speed;
    playerMoving = true;
}

if(keyIsDown(DOWN_ARROW)||downPressed){
    nextY += speed;
    playerMoving = true;
}

if(keyIsDown(UP_ARROW)||upPressed){
    nextY -= speed;
    playerMoving = true;
}

if(playerMoving){

    frameCounter++;

    if(frameCounter >= frameSpeed){

        playerFrame++;

        if(playerFrame >= spriteColumns){
            playerFrame = 0;
        }

        frameCounter = 0;
    }

}else{

    playerFrame = 0;

}

nextColumn=floor(nextX/tileSize);
nextRow=floor(nextY/tileSize);


var left = floor((nextX - playerRadius) / tileSize);
var right = floor((nextX + playerRadius) / tileSize);
var top = floor((nextY - playerRadius) / tileSize);
var bottom = floor((nextY + playerRadius) / tileSize);


if(
top >= 0 &&
bottom < maze.length &&
left >= 0 &&
right < maze[0].length &&

maze[top][left] != 1 &&
maze[top][right] != 1 &&
maze[bottom][left] != 1 &&
maze[bottom][right] != 1
){
    x=nextX;
    y=nextY;
}
}
}


playerColumn=floor(x/tileSize);
playerRow=floor(y/tileSize);

if(
  maze[playerRow][playerColumn]==3
){
    maze[playerRow][playerColumn]=0;
    collectedCoins++;
    score++;

coinSound.setVolume(0.1);
    coinSound.play();


if(collectedCoins >= totalCoins && doorUnlocked == false){

  doorSound.setVolume(2);
  doorSound.play();

  doorUnlocked = true;

}

}



  

    fill(255,255,0);
textSize(30);
text("Score: " + score, 100, 600);
text("Level: " + level, 100, 630);
text("Coins: " + collectedCoins + "/" + totalCoins,100,660);

for(let i=0; i<lives; i++){

  imageMode(CENTER);

  // Spin effect
  var heartSpin = abs(sin(frameCount * 0.1));

  var heartWidth = 40 * heartSpin;
  var heartHeight = 40;


  // Floating effect
  var heartBounce = sin(frameCount * 0.1) * 3;


  // Glow effect
  noStroke();
  fill(255,0,0,70);

  ellipse(
    50 + i*40,
    550 + heartBounce,
    35
  );


  // Heart image
  image(
    heartImg,
    50 + i*40,
    550 + heartBounce,
    heartWidth,
    heartHeight
  );


  imageMode(CORNER);

}

if(level==5 && maze[playerRow][playerColumn]==2 && collectedCoins>=totalCoins){

  if(!win){

    winnerSound.play();
    backgroundSound.stop();

  }

  win=true;
  levelComplete=true;

}

if(
  maze[playerRow][playerColumn]==2 &&
  collectedCoins>=totalCoins
){

  if(level<5){

    levelComplete=true;

    setTimeout(function(){
      restartGame();
    },500);

  }

}


if(gameOver){
    fill(255,0,0);
    textSize(50);
    text("GAME OVER",innerWidth/2,innerHeight/2);

    textSize(25);
    text("Press R to Restart",innerWidth/2,innerHeight/2+60);
}
if(win){

  imageMode(CENTER);

  // Trophy
  image(
    trophyImg,
    width/2,
    height/2 - 170,
    120,
    120
  );

  // Title
  fill(255);
  textSize(45);
  textAlign(CENTER);
  text("Congratulations!", width/2, height/2 - 20);


  // Win message
  fill(255,255,0);
  textSize(55);
  text("YOU WIN!", width/2, height/2 + 50);


  // Restart message
  fill(255);
  textSize(25);
  text("Press R to Play Again", width/2, height/2 + 130);

}

if(gameState=="PLAYING"){
    drawMobileControls();
}

// Damage screen effect
if(damageFlash > 0){

    fill(255,0,0,damageFlash);
    rect(0,0,width,height);

    damageFlash -= 5;

}
}

function keyPressed(){

  // Stop browser scrolling
  if(
    keyCode === UP_ARROW ||
    keyCode === DOWN_ARROW ||
    keyCode === LEFT_ARROW ||
    keyCode === RIGHT_ARROW
  ){
    return false;
  }


 if(keyCode == 82){

reset();

gameState="MENU";

}
function touchStarted(){

var buttonSize = 60;

var centerX = width - 120;
var centerY = height - 120;


// UP button
if(dist(mouseX, mouseY, centerX, centerY - 70) < buttonSize/2){
    upPressed = true;
}


// DOWN button
if(dist(mouseX, mouseY, centerX, centerY + 70) < buttonSize/2){
    downPressed = true;
}


// LEFT button
if(dist(mouseX, mouseY, centerX - 70, centerY) < buttonSize/2){
    leftPressed = true;
}


// RIGHT button
if(dist(mouseX, mouseY, centerX + 70, centerY) < buttonSize/2){
    rightPressed = true;
}


return false;

}
function touchEnded(){

upPressed = false;
downPressed = false;
leftPressed = false;
rightPressed = false;


return false;

}

}

function windowResized(){

 resizeCanvas(windowWidth, windowHeight);

 tileSize = min(
 width / maze[0].length,
 height / maze.length
 );

}


function drawMenu(){

image(menuBackgroundImg, 0, 0, width, height);
fill(0, 0, 0, 120);
rect(0, 0, width, height);


fill(255,255,0);
textAlign(CENTER,CENTER);

textSize(60);
var titleY = 150 + sin(frameCount * 0.05) * 10;
text("MAZE EXPLORER", width/2, titleY);


textSize(25);

var glow = map(sin(frameCount * 0.08), -1, 1, 60, 150);

// Glow around the text
for(let xOffset = -3; xOffset <= 3; xOffset++){
    for(let yOffset = -3; yOffset <= 3; yOffset++){

        if(xOffset != 0 || yOffset != 0){
            fill(25,255,200,glow);
            text(
                "Escape the Maze",
                width/2 + xOffset,
                220 + yOffset
            );
        }

    }
}

// Main text
fill(255);
text("Escape the Maze", width/2, 220);
fill(50,200,50);
rect(
width/2-150,
300,
300,
70,
20
);


fill(255);
textSize(35);
text(
"START GAME",
width/2,
335
);



fill(100,100,255);

rect(
width/2-150,
420,
300,
70,
20
);


fill(255);
textSize(30);

text(
"HOW TO PLAY",
width/2,
455
);



fill(200);
textSize(18);

text(
"Arrow Keys = Move",
width/2,
550
);


text(
"Collect coins and escape!",
width/2,
580
);


}function mousePressed(){


if(gameState=="MENU"){



// START BUTTON

if(
mouseX > width/2-150 &&
mouseX < width/2+150 &&
mouseY > 300 &&
mouseY < 370
){

gameState="PLAYING";

startMusic();

}




}

}