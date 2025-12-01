let userInfo = document.querySelector("#user_info");
let userD = document.querySelector("#user");
let links = document.querySelector("#links");

// إذا في username مخزّن = المستخدم عامل login
if (localStorage.getItem("username")) {
  links.remove();
  userInfo.style.display = "flex";
  userD.innerHTML = localStorage.getItem("username");
}

let logOutBtn = document.querySelector("#logout");
if (logOutBtn) {
  logOutBtn.addEventListener("click", function () {
    localStorage.clear();
    window.location = "login.html";
  });
}