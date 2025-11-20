
document.addEventListener("DOMContentLoaded", () => {


    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const user = document.getElementById("username").value;
            const pass = document.getElementById("password").value;


            if (user === "admin" && pass === "admin123") {
                localStorage.setItem("adminLoggedIn", "true");


                window.location.href = "admin.html";
            } else {
                alert("Invalid Username or Password!");
            }
        });
    }


    if (window.location.pathname.includes("admin.html")) {


        if (localStorage.getItem("adminLoggedIn") === "true") {
            console.log("Admin Authenticated");
        } 
        
 
        else {
            window.location.href = "admin-login.html";
        }
    }
});



function showSection(section) {
    document.querySelectorAll("section").forEach(s => s.classList.add("d-none"));
    document.getElementById(section).classList.remove("d-none");
}



function logout() {
    localStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}



function addService() {
    const name = prompt("Enter service name:");
    const desc = prompt("Enter service description:");

    if (name && desc) {
        document.getElementById("serviceTable").innerHTML += `
            <tr>
                <td>${name}</td>
                <td>${desc}</td>
                <td>
                    <button class="btn btn-warning btn-sm">Edit</button>
                    <button class="btn btn-danger btn-sm">Delete</button>
                </td>
            </tr>
        `;
    }
}
