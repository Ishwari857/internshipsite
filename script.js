const form = document.getElementById("regForm");
const msg = document.getElementById("msg");
const loader = document.getElementById("loader");
const todayDate = document.getElementById("todayDate");

/* ===== Date Format ===== */
const options = { day: '2-digit', month: 'long', year: 'numeric' };
const today = new Date().toLocaleDateString('en-GB', options);
todayDate.innerText = "Date: " + today;

/* ===== Submit ===== */
form.addEventListener("submit", function (e) {
  e.preventDefault();

  loader.style.display = "block";
  msg.innerText = "";
  msg.style.color = "black";

  const timestamp = Date.now();

  // 🔐 Dynamic Token
  const token = btoa(timestamp + "ASTERISC_SECURE_SALT");

  const data = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    projectTitle: document.getElementById("projectTitle").value.trim(),
    description: document.getElementById("description").value.trim(),
    date: today,
    timestamp: timestamp,
    token: token
  };

  fetch("https://script.google.com/macros/s/AKfycbybG47lncrUnQQxTBqL0aB4JqAiK2fRhCGNT9U_lZ1ozwNubd27VAq8qTtpS0ZPA8FcxQ/exec", {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(() => {
    loader.style.display = "none";
    msg.style.color = "green";
    msg.innerText = "Submission Successful! Please check your email.";
    form.reset();
  })
  .catch(() => {
    loader.style.display = "none";
    msg.style.color = "red";
    msg.innerText = "Submission failed. Please try again.";
  });

});
