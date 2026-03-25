const button = document.getElementById("add-activity")
const form = document.getElementById("cleaning-popup");
const cancelBtn = document.querySelector(".cancel-button");

const join_button = document.querySelector("join")

const login_text =document.querySelector(".login_check")
const login_token = localStorage.getItem("token");
const joined_text = document.querySelector(".joined")






button.addEventListener("click",(e)=>{
    form.style.display =   "flex" ;
})
cancelBtn.addEventListener("click",(e)=>{
    form.style.display =   "none" ;
    
});



function login_check(){
    if(!login_token){
        login_text.style.display = "flex"
        let timer = 3;
        const count = document.getElementById("count");

        const countdown = setInterval(() => {
        timer--;
        count.textContent = timer;

        if (timer === 0) {
            clearInterval(countdown);
            window.location.href = "../login/login.html";
        }
    }, 1000);
    }
    else{
        
        
        joined_text.style.display = "flex";
        setTimeout(() => {
        joined_text.style.display = "none"; 
            }, 2000);
    }
    
 } 

    


