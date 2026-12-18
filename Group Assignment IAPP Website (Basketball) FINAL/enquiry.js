const form = document.querySelector("form");
const heading = document.querySelector("main h1");
const subheading = document.querySelector("main h2");
const intro = document.querySelector("main > p");

// Save original left-side text so "Send Another" can restore it
const originalHeading = heading.textContent;
const originalSubheading = subheading.textContent;
const originalIntro = intro.innerHTML;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("full_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value;

  // Update left-side text with next-step info
  heading.textContent = "ENQUIRY RECEIVED";
  subheading.textContent = "WE'LL RESPOND ASAP";
  intro.textContent = "Your message is in the queue. Check your inbox for updates from our committee.";

  // Hide form fields and submit button
  form.querySelectorAll("fieldset, #submit-button").forEach((el) => {
    el.style.display = "none";
  });

  // Helper to highlight key values in #FF5B00
  const highlight = (text) => {
    const span = document.createElement("span");
    span.style.color = "#FF5B00";
    span.style.fontWeight = "bold";
    span.textContent = text;
    return span;
  };

  // Confirmation card wrapper
  const box = document.createElement("div");
  box.style.display = "flex";
  box.style.flexDirection = "column";
  box.style.gap = "14px";

  // Right-side receipt summary
  const message = document.createElement("p");
  message.style.color = "lightgray";
  message.style.fontSize = "18px";
  message.style.lineHeight = "1.5";
  message.style.margin = "0 0 8px 0";

  message.append(
    "Got it, ",
    highlight(name),
    "! We logged your enquiry under ",
    highlight(subject),
    " for ",
    highlight(email),
    "."
  );

  // Solid orange "Back to Home" button
  const homeBtn = document.createElement("a");
  homeBtn.href = "homepage.html";
  homeBtn.textContent = "BACK TO HOME";
  homeBtn.style.cssText = `
    display: block;
    text-align: center;
    text-decoration: none;
    background-color: #FF5B00;
    color: #131515;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: bold;
    letter-spacing: 0.8px;
    border-radius: 50px;
    padding: 12px;
  `;

  // Outlined "Send Another Enquiry" button
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.textContent = "SEND ANOTHER ENQUIRY";
  resetBtn.style.cssText = `
    width: 100%;
    background-color: transparent;
    color: white;
    border: 1.5px solid #FF5B00;
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: bold;
    letter-spacing: 0.8px;
    font-size: medium;
    border-radius: 50px;
    padding: 12px;
    cursor: pointer;
  `;

  // Restore original form and left-side text on reset
  resetBtn.addEventListener("click", () => {
    box.remove();
    form.reset();
    heading.textContent = originalHeading;
    subheading.textContent = originalSubheading;
    intro.innerHTML = originalIntro;
    form.querySelectorAll("fieldset, #submit-button").forEach((el) => {
      el.style.display = "";
    });
  });

  box.append(message, homeBtn, resetBtn);
  form.appendChild(box);
});	