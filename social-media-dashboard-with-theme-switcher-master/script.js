let input = document.querySelector("#theme");
let body = document.querySelector("body")

input.addEventListener("click", function(){
  
   body.classList.toggle("dark");
})