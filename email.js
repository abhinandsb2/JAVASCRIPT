function sendEmail(event){
    event.preventDefault();
    const data = {
        name:document.getElementById("name").value,
        email:document.getElementById("email").value,
        number:document.getElementById("number").value,
        message:document.getElementById("message").value,
    }
    emailjs.send("service_gbdphxn","template_xeujuqa",data)
    .then(function(res){
        alert("Success")
        document.getElementById("formcontact").reset()
    },function(error){
        alert("failed",error)
    })
}