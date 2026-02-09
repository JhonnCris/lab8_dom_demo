const title = document.getElementById("title");
const Nameinput = document.getElementById("Nameinput");
const Ageinput = document.getElementById("Ageinput");
const output = document.getElementById("output");

const description = document.querySelector(".description");
const button = document.querySelector("#submitBtn");
button.addEventListener("click", function() {
    button.textContent = "Clicked!";
    let name = Nameinput.value;
    let age = Ageinput.value;
    
    output.innerHTML = "<p style='color:blue;'>Button was Clicked</p>"; 

    if (age == 18) {
        output.innerHTML += "<p style='color:blue;'> You are 18 years old.</p>";
    }
    else {
        output.innerHTML += "<p style='color:orange;'>You are not 18 years old.</p>";
    }


    if (age ==='18') {
        output.innerHTML += "<p style= 'color:blue'> You are 18 years old! (STRICT)</p>";
    }
    else {
        output.innerHTML += "<p style='color:orange;'>You are not 18 years old! (STRICT)</p>";
    }

    if (name !="") {
        output.innerHTML += "<p style='color:blue;'>Hello, my name is" + name + " and I am "+ age + "years old!</p>";
    }
    else {
        output.innerHTML += "<p style='color:orange;'>Please enter your name!</p>";
    }
})

