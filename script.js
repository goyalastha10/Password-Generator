let Password=document.querySelector(".password")
let Generate=document.querySelector(".generate")
let Copy=document.querySelector(".copy")
let Uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let Lowercase="abcdefghijklmnopqrstuvwxyz"; 
let Number="1234567890";
let symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
let string=Uppercase+Lowercase+Number+symbols
function password(){
    let randomPassword="";
    for (let i = 0; i < 12; i++) {
        let randomIndex = Math.floor(Math.random() * string.length);
        randomPassword += string[randomIndex];
}

    Password.value = randomPassword;
}
Generate.addEventListener("click",function(){
    return password();
})
Copy.addEventListener("click",function(){
        navigator.clipboard.writeText(Password.value)
})