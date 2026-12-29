const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click" , ()=> {
    createpassword()
});

copyIconEl.addEventListener("click" , ()=> {
    copyVlue();
    if (inputEl.value) {
        alertContainerEl.classList.remove("active");
    setTimeout(() => {
        alertContainerEl.classList.add("active");
    }, 2000);
    }
});

function createpassword() {
    const nummber = "1234567890qwertyuiopasdfghjklzxcvbnm!@#$%^&*()+_?>:[]{}QWERTYUIOPASDFGHJKLZXCVBNM"
    let password = "" ;
    const passwordLenght = 10 ; 
    for (let i = 0; i < passwordLenght; i++) {
       const rondumnumber = Math.floor(Math.random() * nummber.length);
       password += nummber.substring(rondumnumber , rondumnumber + 1);
    }
    inputEl.value = password;
    alertContainerEl.innerText = password + " copied";
};

function copyVlue(){
    inputEl.select();
    inputEl.setSelectionRange(0 , 9999);
    navigator.clipboard.writeText(inputEl.value);
}