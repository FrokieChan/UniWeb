const reset = document.getElementById("resetPass")
const Form = document.getElementById("resetform")

reset.addEventListener("click",(e)=>{
    e.preventDefault();
    if (Form.style.display === "flex") {
        Form.style.display = "none";
    } else {
        Form.style.display = "flex";
    }
})

function resetPass(){
    alert("A link to reset password has been sent to your email");
    window.location.reload();
}