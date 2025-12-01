let firstname = document.querySelector("#first-name");
let lastname = document.querySelector("#last_name"); 
let email = document.querySelector("#email");
let password = document.querySelector("#password");

let register_btn = document.querySelector("#sign_up");

register_btn.addEventListener("click", function (e) {
  e.preventDefault();

  if (
    firstname.value === "" ||
    lastname.value === "" ||
    email.value === "" ||
    password.value === ""
  ) {
    alert("please fill data");
  } else {
    localStorage.setItem("firstname", firstname.value);
    localStorage.setItem("lastname", lastname.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("password", password.value);

    setTimeout(() => {
      window.location = "login.html";
    }, 1500);
  }
});
