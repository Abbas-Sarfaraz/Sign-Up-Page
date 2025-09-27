let title = document.querySelector(".title");
let name = document.querySelector(".name");
let text = document.querySelector(".text");
let signInBtn = document.querySelector(".signinbtn");
let signUpBtn = document.querySelector(".signupbtn");

signInBtn.addEventListener("click", () =>{
     name.style.maxHeight = "0";
    title.innerHTML = "Sign In";
    text.innerHTML = "Forgot Password";
    signInBtn.classList.remove("disable");
    signUpBtn.classList.add("disable");
});

signUpBtn.addEventListener("click", () =>{
    name.style.maxHeight = "60px";
    title.innerHTML = "Sign Up";
    text.innerHTML = "Password Suggestion";
    signUpBtn.classList.remove("disable");
    signInBtn.classList.add("disable");
    
   
});
