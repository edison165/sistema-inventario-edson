
function login(){
    const rol = document.getElementById("rol").value;
    localStorage.setItem("rol", rol);
    window.location.href = "dashboard.html";
}

function logout(){
    localStorage.removeItem("rol");
    window.location.href = "index.html";
}
