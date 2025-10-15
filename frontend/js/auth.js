const API_URL = "http://localhost:5000/api/auth";

const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(signupForm).entries());

    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    document.getElementById("signupResult").textContent =
      json.token ? "Signup successful! You can now login." : json.message;
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(loginForm).entries());

    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (json.token) {
      localStorage.setItem("token", json.token);
      document.getElementById("loginResult").textContent = "Login successful!";
      setTimeout(() => (window.location.href = "memos.html"), 1000);
    } else {
      document.getElementById("loginResult").textContent = json.message;
    }
  });
}
