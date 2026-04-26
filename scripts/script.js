//Varible
const myImage = document.querySelector("img");
const myButtonOne = document.getElementById("myButtonFirst");
const myButtonTwo = document.getElementById("myButtonSecond");
const myHeading1 = document.querySelector("h1");
const myHeading3 = document.querySelector("h3");
const myLink = document.querySelector("a");

myImage.onclick = () => {
	alert("You are click on foto!!!");
}

myLink.onclick = () => {
	myLink.style.color = "#006400";
}

myButtonOne.onclick = () => {
	myHeading1.textContent = "You are click!";
}

//User name Input and Print
function setUserName() {
	let myName = prompt("Enter you are name: ");
	localStorage.setItem("name", myName);
	myHeading3.textContent = "Hello " + myName;
}

if (!localStorage.getItem("name")) {
	setUserName();
} else {
	let storeName = localStorage.getItem("name");
	myHeading3.textContent = "Hello " + storeName; 
}

myButtonTwo.onclick = () => {
	setUserName();
}

