document.getElementById("studentForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    let li = document.createElement("li");

    li.textContent = "Name: " + name + " | Roll No: " + roll;

    document.getElementById("studentList").appendChild(li);

    document.getElementById("studentForm").reset();

});