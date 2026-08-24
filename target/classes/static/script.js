const API_URL = "/api/students";

const form = document.getElementById("studentForm");
const studentIdField = document.getElementById("studentId");
const nameField = document.getElementById("name");
const rollNoField = document.getElementById("rollNo");
const courseField = document.getElementById("course");
const emailField = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const tableBody = document.getElementById("studentTableBody");
const messageBox = document.getElementById("message");

// ---------- Helpers ----------
function showMessage(text, type = "success") {
  messageBox.textContent = text;
  messageBox.className = type;
  setTimeout(() => {
    messageBox.textContent = "";
    messageBox.className = "";
  }, 2500);
}

function resetForm() {
  form.reset();
  studentIdField.value = "";
  submitBtn.textContent = "Add Student";
  cancelBtn.classList.add("hidden");
}

// ---------- READ: Load all students ----------
async function loadStudents() {
  try {
    const res = await fetch(API_URL);
    const students = await res.json();

    tableBody.innerHTML = "";
    students.forEach(s => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.rollNo}</td>
        <td>${s.course || "-"}</td>
        <td>${s.email || "-"}</td>
        <td>
          <button class="action-btn edit-btn" onclick="editStudent(${s.id})">Edit</button>
          <button class="action-btn delete-btn" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  } catch (err) {
    showMessage("Failed to load students.", "error");
  }
}

// ---------- CREATE / UPDATE (same form) ----------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    name: nameField.value.trim(),
    rollNo: rollNoField.value.trim(),
    course: courseField.value.trim(),
    email: emailField.value.trim()
  };

  const id = studentIdField.value;

  try {
    let res;
    if (id) {
      // UPDATE
      res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } else {
      // CREATE
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    }

    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error || "Something went wrong.");
    }

    showMessage(id ? "Student updated successfully!" : "Student added successfully!");
    resetForm();
    loadStudents();
  } catch (err) {
    showMessage(err.message, "error");
  }
});

// ---------- Populate form for editing ----------
async function editStudent(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`);
    const student = await res.json();

    studentIdField.value = student.id;
    nameField.value = student.name;
    rollNoField.value = student.rollNo;
    courseField.value = student.course;
    emailField.value = student.email;

    submitBtn.textContent = "Update Student";
    cancelBtn.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (err) {
    showMessage("Failed to load student details.", "error");
  }
}

// ---------- DELETE ----------
async function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete student.");

    showMessage("Student deleted successfully!");
    loadStudents();
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// ---------- Cancel edit ----------
cancelBtn.addEventListener("click", resetForm);

// ---------- Initial load ----------
loadStudents();
