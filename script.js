//This will allow JavaScript know how to identify each button.
let bioBtn = document.getElementById("bioBtn");
let chemBtn = document.getElementById("chemBtn");
let physBtn = document.getElementById("physBtn");

//Biology button 
bioBtn.onclick = function (event) {
  event.preventDefault(); // stops page jump

  if (true) {
    alert("You clicked Biology!");
  }
};

//Chemistry button
chemBtn.onclick = function(event) {
  event.preventDefault(); // stops page jump

  if (true) {
    alert("You clicked Chemistry!");
  }
};


//Physics button
physBtn.onclick = function(event) {
  event.preventDefault(); // stops page jump

  if (true) {
    alert("You clicked Physics!");
  }
};