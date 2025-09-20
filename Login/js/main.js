var signInEmail=document.getElementById("signInEmail");
var signInPassword=document.getElementById("signInPassword");
var loginButton=document.getElementById("loginButton");
var alert=document.getElementById("alert");
var inputCard=document.querySelector(".inputCard");
var welcomeCard=document.querySelector(".welcomeCard");
var logoutButton=document.getElementById("logoutButton");
var userName=document.querySelector(".userName");
var userInfo=[];
userInfo=JSON.parse(localStorage.getItem("userInfo"));



loginButton.addEventListener("click",function(){
   checkUser();
   
})

function checkUser(){
    var found = false;
    for(var i=0;i<userInfo.length;i++)
    {
        if(signInEmail.value==userInfo[i].email && signInPassword.value==userInfo[i].password){
            location.href="../home/index.html";
            var y=userInfo[i].name
            localStorage.setItem("userName",y);
            found=true;
            break;}
        
        if(!found)
        {
            alert.classList.remove("d-none");
            passwordAlert.classList.add("d-none");
            emailAlert.classList.add("d-none");
        }
}
        
    }
    
    
    










