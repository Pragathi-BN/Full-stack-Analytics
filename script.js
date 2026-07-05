function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("message").innerHTML = "Invalid username or password!";
    }
}
function logout() {
    window.location.href = "index.html";
}
function showDateTime() {
    let now = new Date();
    document.getElementById("datetime").innerHTML = now.toLocaleString();
}

showDateTime();
setInterval(showDateTime, 1000);
function darkMode() {
    document.body.classList.toggle("dark");
}