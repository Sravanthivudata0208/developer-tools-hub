// Password Generator

function generatePassword(){

let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

let password = "";

for(let i=0;i<10;i++){

password += chars.charAt(Math.floor(Math.random()*chars.length));

}

document.getElementById("password").value = password;

}


// Copy Password

function copyPassword(){

let passwordField = document.getElementById("password");

passwordField.select();

document.execCommand("copy");

alert("Password copied!");

}


// Random Color Generator

function generateColor(){

let color = "#" + Math.floor(Math.random()*16777215).toString(16);

document.body.style.background = color;

document.getElementById("colorCode").innerText = color;

}


// Character Counter

let textInput = document.getElementById("textInput");

textInput.addEventListener("input", function(){

document.getElementById("count").innerText = textInput.value.length;

});


// Dark Mode

function toggleDarkMode(){

document.body.classList.toggle("dark");

}