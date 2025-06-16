
var register = document.getElementById("registerForm");
var loginForm = document.getElementById("loginForm");
var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var passwordInput = document.getElementById("passwordInput");
var wrongMessage = document.getElementById("wrongMessage");
var userName=document.getElementById("userName");

if (register) {
  register.addEventListener("submit", function (e) {
    e.preventDefault();
    var isNameValid = validateForm(nameInput);
    var isEmailValid = validateForm(emailInput);
    var isPasswordValid = validateForm(passwordInput);
    if (isNameValid && isEmailValid && isPasswordValid) {
      if (registerUser()) {
        window.location.href = "login.html";
      }
    }
  });

  nameInput.addEventListener("input", function () {
    validateForm(nameInput);
  });

  emailInput.addEventListener("input", function () {
    validateForm(emailInput);
  });

  passwordInput.addEventListener("input", function () {
    validateForm(passwordInput);
  });
}

function validateForm(element) {
  var regex = {
    nameInput: /^[A-Z][\w-]{3,10}\s?\w{0,10}$/,
    emailInput:
      /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9]))\.){3}(?:(2(5[0-5]|[0-4][0-9])|1[0-9][0-9]|[1-9]?[0-9])|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/,
    passwordInput:
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$ %^&*-]).{8,}$/,
  };

  if (regex[element.id].test(element.value.trim())) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    element.nextElementSibling.classList.remove("d-none");
    return false;
  }
}

function registerUser() {
  if (!nameInput || !emailInput || !passwordInput) return false;

  var name = nameInput.value.trim();
  var email = emailInput.value.trim().toLowerCase();
  var password = passwordInput.value.trim();
  var alertMessage = document.getElementById("alertMessage");
  var users = JSON.parse(localStorage.getItem("users")) || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      alertMessage.classList.remove("d-none");
      return false;
    }
  }

  var newUser = {
    name: name,
    email: email,
    password: password,
  };

  users.push(newUser);
  localStorage.setItem("users", JSON.stringify(users));
  return true;
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!emailInput || !passwordInput) return;

    var email = emailInput.value.trim().toLowerCase();
    var password = passwordInput.value.trim();
    var users = JSON.parse(localStorage.getItem("users")) || [];

    var foundUser = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email === email && users[i].password === password) {
        foundUser = users[i];
        break;
      }
    }

    if (foundUser !== null) {
      localStorage.setItem("loggedInUser",foundUser.name);
      window.location.href = "home.html";
    } else {
      wrongMessage.classList.remove("d-none");
    }
  });
}

window.addEventListener("DOMContentLoaded", function () {
  var userName = document.getElementById("userName");
  var name = localStorage.getItem("loggedInUser");
  if (name && userName) {
    userName.innerHTML = `<h1 class="text-center">Hello ${name}</h1>`;
  }
});
var logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });
}

