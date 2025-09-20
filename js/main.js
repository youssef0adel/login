var signUpName=document.getElementById("signUpName");
var signUpEmail=document.getElementById("signUpEmail");
var signUpPassword=document.getElementById("signUpPassword");
var signUpButton=document.getElementById("signUpButton");
var inputCard=document.querySelector(".inputCard");
var welcomeCard=document.querySelector(".welcomeCard");
var logoutButton=document.getElementById("logoutButton");
var userName=document.querySelector(".userName");
var alert=document.getElementById("alert")
var userInfo = [];


if(localStorage.getItem("userInfo")!=null)
{
    userInfo=JSON.parse(localStorage.getItem("userInfo"))
}
else
{
    userInfo=[];
}

function signUp(){
    obj={
        name:signUpName.value,
        email:signUpEmail.value,
        password:signUpPassword.value
    }

    if(signUpEmail.value!="" && signUpPassword.value!="")
    {
        userInfo.push(obj);
        localStorage.setItem("userInfo",JSON.stringify(userInfo));
        location.href="Login/index.html" ;
    }
    else
    {
        alert.classList.remove("d-none");
    } 
}




signUpButton.addEventListener("click",function(){
   signUp();
     
})

