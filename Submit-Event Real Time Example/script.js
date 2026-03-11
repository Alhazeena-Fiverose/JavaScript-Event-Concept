const form = document.getElementById("job-form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const jobtitle = document.getElementById("job");
const message = document.getElementById("msg");
const button = document.getElementById("error");

form.addEventListener("submit", (e) => {
e.preventDefault();


if(name.value === "" || email.value === "" || jobtitle.value === "" || message.value === "" || button.value === ""){
error.innerText = "All Fields are Required";
}else{
    error.innerText = "";
    error.innerText = "Application Submitted Successfully...";
}

})