const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input")

btnEl.addEventListener("click" , () => {
    createpassword()
})

function createpassword() {
    const nummber = "1234567890qwertyuiopasdfghjklzxcvbnm!@#$%^&*()+_?>:[]{}QWERTYUIOPASDFGHJKLZXCVBNM"
    let password = "" ;
    const passwordLenght = 14 ; 
    for (let i = 0; i < passwordLenght; i++) {
       const rondumnumber = Math.floor(Math.random() * nummber.length);
       password += nummber.substring(rondumnumber , rondumnumber + 1);
    }
    inputEl.value = password;
}