function validateForm() {
  let name = document.getElementById("name").value;
  if(name==""){
    alert("Please enter your name");
    return false;
  }
  let email = document.getElementById("email").value;
  if(email==""){
    alert("Please enter your email");
    return false;
  }
}