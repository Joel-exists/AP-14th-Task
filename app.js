import { api } from './api.js';

const studentsDiv = document.getElementById("students");
const saveBtn = document.getElementById("saveBtn");

let localStudents = [];

saveBtn.addEventListener("click", saveStudent);

async function loadStudents() {

  const students = await api.getStudents();

  localStudents = students.map(s => ({
    id: s.id,
    name: s.name,
    department: "N/A",
    email: s.email || "",
    username: s.username || "",
    phone: s.phone || "",
    website: s.website || "",
    company: s.company?.name || "",
    address: `${s.address?.street || ""} ${s.address?.city || ""}`.trim(),
    catchPhrase: s.company?.catchPhrase || ""
  }));

  displayStudents();
}

function displayStudents() {

  studentsDiv.innerHTML = localStudents.map(({ id, name, department, email, username, phone, website, company, address, catchPhrase }) => `
    <div class="card">
      <strong>${id} - ${name}</strong> (${department})   
      <br/>
      <b>Username:</b> ${username}
      <br/>
      <b>Email:</b> ${email}
      <br/>
      <b>Phone:</b> ${phone}
      <br/>
      <b>Website:</b> ${website}
      <br/>
      <b>Company:</b> ${company}
      <br/>
      <b>Address:</b> ${address}
      <br/>
      <b>Catch Phrase:</b> ${catchPhrase}
      <br/>
      <button onclick="editStudent(${id})">Edit</button>
      <button onclick="deleteStudent(${id})">Delete</button>
    </div>
  `).join("");
}

async function saveStudent() {

  const id = document.getElementById("studentId").value;
  const name = document.getElementById("studentName").value;
  const department = document.getElementById("department").value;
  const email = document.getElementById("email").value;
  const username = document.getElementById("username").value;
  const phone = document.getElementById("phone").value;
  const website = document.getElementById("website").value;
  const company = document.getElementById("company").value;
  const address = document.getElementById("address").value;
  const catchPhrase = document.getElementById("catchPhrase").value;

  if (!id) {

    const newStudent = await api.createStudent({ name, department, email, username, phone, website, company, address, catchPhrase });

    localStudents.push({
      id: newStudent.id,
      name,
      department,
      email,
      username,
      phone,
      website,
      company,
      address,
      catchPhrase
    });

  } else {

    await api.updateStudent(id, { name, department, email, username, phone, website, company, address, catchPhrase });

    const index = localStudents.findIndex(s => s.id == id);
    localStudents[index] = { id: Number(id), name, department, email, username, phone, website, company, address, catchPhrase };

  }

  clearForm();
  displayStudents();
}

window.editStudent = function(id) {

  const student = localStudents.find(s => s.id === id);

  document.getElementById("studentId").value = student.id;
  document.getElementById("studentName").value = student.name;
  document.getElementById("department").value = student.department;
  document.getElementById("email").value = student.email;
  document.getElementById("username").value = student.username;
  document.getElementById("phone").value = student.phone;
  document.getElementById("website").value = student.website;
  document.getElementById("company").value = student.company;
  document.getElementById("address").value = student.address;
  document.getElementById("catchPhrase").value = student.catchPhrase;
}

window.deleteStudent = async function(id) {

  await api.deleteStudent(id);

  localStudents = localStudents.filter(s => s.id !== id);

  displayStudents();
}

function clearForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("studentName").value = "";
  document.getElementById("department").value = "";
  document.getElementById("email").value = "";
  document.getElementById("username").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("website").value = "";
  document.getElementById("company").value = "";
  document.getElementById("address").value = "";
  document.getElementById("catchPhrase").value = "";
}

loadStudents();