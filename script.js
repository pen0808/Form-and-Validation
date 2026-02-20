const form = document.getElementById("form");
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    form.addEventListener("submit", function(e) {
      e.preventDefault();
      validateInputs();
    });

    function validateInputs() {
      const usernameValue = username.value.trim();
      const emailValue = email.value.trim();
      const passwordValue = password.value.trim();
      const confirmPasswordValue = confirmPassword.value.trim();

      // Username validation
      if (usernameValue === "") {
        setError(username, "Username is required");
      } else {
        setSuccess(username);
      }

      // Email validation
      if (emailValue === "") {
        setError(email, "Email is required");
      } else if (!isValidEmail(emailValue)) {
        setError(email, "Enter a valid email");
      } else {
        setSuccess(email);
      }

      // Password validation
      if (passwordValue === "") {
        setError(password, "Password is required");
      } else if (passwordValue.length < 6) {
        setError(password, "Password must be at least 6 characters");
      } else {
        setSuccess(password);
      }

      // Confirm password validation
      if (confirmPasswordValue === "") {
        setError(confirmPassword, "Please confirm your password");
      } else if (confirmPasswordValue !== passwordValue) {
        setError(confirmPassword, "Passwords do not match");
      } else {
        setSuccess(confirmPassword);
      }
    }

    function setError(input, message) {
      const formControl = input.parentElement;
      const small = formControl.querySelector("small");
      small.innerText = message;
      formControl.className = "form-control error";
    }

    function setSuccess(input) {
      const formControl = input.parentElement;
      formControl.className = "form-control success";
    }

    function isValidEmail(email) {
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      return re.test(email);
    }