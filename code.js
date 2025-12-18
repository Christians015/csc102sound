var mySound;
function play() 
{
	mySound = new sound("assets/owl.mp3");
	mySound.play();
}
function sound(src)
{
	this.sound = document.createElement("audio");
	this.sound.src = src;
	this.play = function()
	{this.sound.play();}

}
function stop()
{
	window.location.reload();


}

var count = 10;//global variable
var intervalidID;
var x = 400;
var y = 100;
var changex=50;
var changey=10;
var imgWidth = 100;
var imgHeight = 100;
function start()
{
	document.getElementById("start").disabled =true;
	document.getElementById("done").disabled =false;

	intervalidID=setInterval(moveImage,500);//1000= # of ms before next moveImage
}

function stop()
{
	document.getElementById("start").disabled =false;
	document.getElementById("done").disabled =true;
    
	clearInterval(intervalidID);
}
function countdown() {
	document.getElementById("countdown").innerHTML = count;
	count--; // count = count - 1
}

function moveImage() {
	var img = document.getElementById("movingImage");
	if (!img) return;

	img.style.top = y + "px";
	img.style.left = x + "px";
	

	if (x + imgWidth > window.innerWidth || x < 10) {
		changex = -changex;
	}
	if (y + imgHeight > window.innerHeight || y < 10) {
		changey = -changey;
	}
	x = x + changex;
	y = y + changey;
}