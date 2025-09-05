var balloon,img1,img2
var database
var height
var bg



function preload(){
    bg=loadImage("Images/cityImage.png")
    img1=loadAnimation("Images/HotAirBallon-01.png")
    img2=loadAnimation("Images/HotAirBallon-01.png","Images/HotAirBallon-02.png","Images/HotAirBallon-03.png")
}

function setup(){
database=firebase.database()
createCanvas(1500,700)
balloon=createSprite(250,650)
balloon.addAnimation("hotairballoon",img1)
balloon.scale=0.7
var balloonheight=database.ref("balloon/height")
balloonheight.on("value",readheight)
} 
 
function draw(){
background(bg)
drawSprites()
if(keyDown(LEFT_ARROW)){
    updateHeight(-10,0)
    balloon.addAnimation("hotairballoon",img2)
}
else if(keyDown(RIGHT_ARROW)){
updateHeight(10,0)
    balloon.addAnimation("hotairballoon",img2)
}
else if(keyDown(UP_ARROW)){
updateHeight(0,-10)
    balloon.addAnimation("hotairballoon",img2)
    balloon.scale-=0.005
}
else if(keyDown(DOWN_ARROW)){
updateHeight(0,10)
    balloon.addAnimation("hotairballoon",img2)
    balloon.scale+=0.005
}
}
function updateHeight(x,y){
    database.ref("balloon/height").set({
        x:height.x+x,
        y:height.y+y
    })
}   
function readheight(data){
    height=data.val()
   balloon.x=height.x
   balloon.y=height.y 
}