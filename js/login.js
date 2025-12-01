let emailInput     = document.querySelector("#email");
let passwordInput  = document.querySelector("#password");
let loginBtn       = document.querySelector("#sign_in");

let storedEmail     = localStorage.getItem("email");
let storedPassword  = localStorage.getItem("password");
let storedFirstname = localStorage.getItem("firstname");

loginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (emailInput.value === "" || passwordInput.value === "") {
    alert("please fill data");
  } else {
    if (emailInput.value === storedEmail && passwordInput.value === storedPassword) {
      alert("Login Success!");

      // أهم سطر: نثبّت أن المستخدم عامل login
      localStorage.setItem("username", storedFirstname || emailInput.value);

      setTimeout(() => {
        window.location = "index.html";
      }, 1500);
    } else {
      alert("email or password is wrong!");
    }
  }
});
