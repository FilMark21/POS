function loginUser() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // default password
    const savedPassword = localStorage.getItem("adminPassword") || "admin123";

    if (username === "admin" && password === savedPassword) {
        alert("Login successful!");
        window.location.href = "/dashboard/dashboard.html";
        return false;
    } else {
        alert("Invalid username or password!");
        return false;
    }
}


