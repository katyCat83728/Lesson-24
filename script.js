function validate(e){
    e.preventDefault()

    const email = document.getElementById("email").value
    const pass = document.getElementById("password").value
    const age = document.getElementById("age").value
    const msgbox = document.getElementById("message").value

    let message = ""
    if(email === ''){
        message="Enter an email to proceed!"
        // msgbox.style.color="red";
    }
    else if (email != 'despacito@gmail.com') {
        message = "Email incorrect"
        // msgbox.style.color = "red";
    }
    else if (pass=== '') {
        message = "Enter a password to proceed!"
        // msgbox.style.color = "red";
    }
    else if (pass != 'despacito123') {
        message = "Incorrect password"
        // msgbox.style.color = "red"
    }
    else if (age === '') {
        message = "Enter age to proceed"
        // msgbox.style.color = "red"
    }
   else {
    message = "Login succesfull!"
    // msgbox.style.color= "green"

}
msgbox.innerHTML = message
                }