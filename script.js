// === Ball Color Changing ===
let ball = document.getElementById("ball");
let resetBtn = document.querySelector(".reset");
let btnGreen = document.querySelector(".btn_g");
let btnYellow = document.querySelector(".btn_y");
let btnRed = document.querySelector(".btn_r");

// green
btnGreen.addEventListener("click", function (){
  ball.style.backgroundColor = "green";
});

// yellow
btnYellow.addEventListener("click", function (){
  ball.style.backgroundColor = "yellow";
});

// red
btnRed.addEventListener("click", function (){
  ball.style.backgroundColor = "red";
});

// reset
resetBtn.addEventListener("click", function (){
  ball.style.backgroundColor = "";
});


// === TAP Counter ===
let count = document.getElementById("count");
let plus = document.querySelector(".plus");      // "-" button
let minus = document.querySelector(".minus");    // "+" button
let restart = document.querySelector(".restart");

let i = 0;

// Plus button click
plus.addEventListener("click", function() {
  i++;
  count.textContent = i;
});

// Minus button click
minus.addEventListener("click", function() {
  if (i > 0) {
    i--;
    count.textContent = i;
  }
});

// Restart button click
restart.addEventListener("click", function() {
  i = 0;
  count.textContent = i;
});



// === from ===
let name = document.getElementById("name")
let email = document.getElementById("email")
let password = document.getElementById("password")
let submit = document.querySelector(".submit")


submit.addEventListener("click", function(){
  if (name.value == "" && email.value == "" && password.value == "") {
    alert("Please Sign In First!");
  } 
  else if (name.value == "") {
    alert("Please enter your Name!");
  } 
  else if (email.value == "") {
    alert("Please enter your E-mail!");
  } 
  else if (password.value == "") {
    alert("Please enter your Password!");
  } 
  else if (password.value.length < 6) {
    alert("Password must be at least 6 characters long!");
  } 
  else {
    console.log("Name:", name.value);
    console.log("Email:", email.value);
    console.log("Password:", password.value);
    alert("Form Submitted Successfully ✅");
  }
})

let pass_hide = document.querySelector(".pass_hide");
let passIcon = pass_hide.querySelector("i");

pass_hide.addEventListener("click", function () {

  if (password.type === "password") {
    password.type = "text";
    passIcon.classList.remove("fa-eye-slash");
    passIcon.classList.add("fa-eye");
  } else {
    password.type = "password";
    passIcon.classList.remove("fa-eye");
    passIcon.classList.add("fa-eye-slash");
  }
});