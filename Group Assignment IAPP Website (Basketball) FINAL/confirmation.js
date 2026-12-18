const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const params = new URLSearchParams(window.location.search);
const firstName = (params.get("firstName") || "").trim();
const lastName = (params.get("lastName") || "").trim();
const studentId = params.get("studentId") || "N/A";
const skillLevel = capitalize(params.get("skillLevel") || "N/A");
const practiceLocation = capitalize(params.get("location") || "N/A");

const fullName = [firstName, lastName].filter(Boolean).join(" ") || "Player";
const summaryEl = document.getElementById("summary");

summaryEl.textContent = "";

const parts = [
  "Thanks, ",
  { highlight: fullName },
  "! We received your registration under Student ID ",
  { highlight: studentId },
  " (",
  { highlight: `${skillLevel} level` },
  ", preferred practice: ",
  { highlight: practiceLocation },
  ")."
];

parts.forEach((part) => {
  if (typeof part === "string") {
    summaryEl.appendChild(document.createTextNode(part));
  } else {
    const span = document.createElement("span");
    span.className = "highlight";
    span.textContent = part.highlight;
    summaryEl.appendChild(span);
  }
});