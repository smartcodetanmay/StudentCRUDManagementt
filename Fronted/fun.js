const API = "http://localhost:9000/";

 
async function getStudents() {
    const res = await fetch(API +"gs");
    const data = await res.json();

    let list = document.getElementById("list");
    list.innerHTML = "";

    data.forEach(s => {
        list.innerHTML += `
        <li>
            <b>${s.name}</b> | Age: ${s.age} | City: ${s.city} | Marks: ${s.marks}
            <button onclick="deleteStudent('${s._id}')">Delete</button>
        </li>`;
    });
}

 
async function addStudent() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const city = document.getElementById("city").value;
    const marks = document.getElementById("marks").value;

    if (!name || !age || !city || !marks) {
        alert("All fields required!");
        return;
    }

    await fetch(API + "add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, age, city, marks })
    });

   
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("city").value = "";
    document.getElementById("marks").value = "";

    getStudents();
}

  
async function deleteStudent(id) {
    await fetch(API + "/student/" + id, {
        method: "DELETE"
    });

    getStudents();
}

getStudents();