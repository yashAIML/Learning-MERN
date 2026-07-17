let card = document.querySelector(".cardfollower")

document.addEventListener("mousemove",(e)=>{
   card.style.top = e.clientY + "px"
   card.style.left = e.clientX + "px"
   card.style.transition ="linear 0.3s"
})