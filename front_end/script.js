const API = "http://localhost:3000/students";

async function addStudent() {
  const name = document.getElementById("name").value;
  const department = document.getElementById("department").value;

  if (!name || !department) {
    alert("Please fill all fields");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, department })
  });

  document.getElementById("name").value = "";
  document.getElementById("department").value = "";

  loadStudents();
}

async function loadStudents() {
  const res = await fetch(API);
  const students = await res.json();

  const list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach(s => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${s.name} (${s.department})</span>
      <button class="delete" onclick="deleteStudent('${s._id}')">Delete</button>
    `;

    list.appendChild(li);
  });
}

async function deleteStudent(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadStudents();
}

loadStudents();
