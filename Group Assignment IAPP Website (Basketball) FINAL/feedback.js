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

  const nameInput = document.getElementById("full_name").value.trim();
  const name = nameInput || "there";
  const programme = document.getElementById("programme").value;
  const rating = document.getElementById("rating").value;
  const recommend = document.getElementById("recommend").value;

  // Update left-side headings to match the registration confirmation style
  heading.textContent = "FEEDBACK RECEIVED";
  subheading.textContent = "THANKS FOR SHARING";
  intro.textContent = "Your thoughts help us keep making every session better for the club.";

  // Hide form fields
  form.querySelectorAll("fieldset, #submit-button").forEach((el) => {
    el.style.display = "none";
  });

  const highlight = (text) => {
    const span = document.createElement("span");
    span.style.color = "#FF5B00";
    span.style.fontWeight = "bold";
    span.textContent = text;
    return span;
  };

  const box = document.createElement("div");
  box.style.display = "flex";
  box.style.flexDirection = "column";
  box.style.gap = "14px";

  const message = document.createElement("p");
  message.style.color = "lightgray";
  message.style.fontSize = "18px";
  message.style.lineHeight = "1.5";
  message.style.margin = "0 0 8px 0";

  message.append(
    "Thanks, ",
    highlight(name),
    "! We logged your ",
    highlight(`${rating}/5`),
    " rating for ",
    highlight(programme),
    " (Recommend: ",
    highlight(recommend),
    ")."
  );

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

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.textContent = "SEND ANOTHER RESPONSE";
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