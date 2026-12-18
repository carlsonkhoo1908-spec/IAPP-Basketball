const form = document.querySelector("form");
const studentIdInput = document.getElementById("student_id");

studentIdInput.addEventListener("input", () => {
  studentIdInput.value = studentIdInput.value.toUpperCase();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const params = new URLSearchParams({
    firstName: document.getElementById("first_name").value.trim(),
    lastName: document.getElementById("last_name").value.trim(),
    studentId: studentIdInput.value.trim(),
    skillLevel: document.getElementById("skill_level").value,
    location: document.getElementById("location").value,
  });

  window.location.href = `confirmation.html?${params.toString()}`;
});
