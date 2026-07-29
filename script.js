document.getElementById("themeBtn").onclick = () => {
  document.body.classList.toggle("dark");
};

document.getElementById("contactForm").onsubmit = (e) => {
  e.preventDefault();
  const n = document.getElementById("name").value.trim();
  const em = document.getElementById("email").value.trim();
  const m = document.getElementById("msg").value.trim();

  if (!n || !em || !m) {
    alert("Please fill all fields");
    return;
  }
  alert("Message submitted!");
};
