var userName=document.querySelector(".userName");
var logoutButton=document.getElementById("logoutButton")

userName.innerHTML=`<span>${localStorage.getItem("userName")}<span/>`

logoutButton.addEventListener("click",function(){
    localStorage.removeItem("userName");
    location.href="../index.html"
})