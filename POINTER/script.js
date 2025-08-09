// var imageDiv =documnet.querySelector("#Image")


var main = document.querySelector("#main")
var cursore = document.querySelector("#courser")

main.addEventListener("mousemove",function(dets){
  gsap.to(cursore,{
    x:dets.x,
    y:dets.y,
    duration: 0.4,

  })
})

main.addEventListener("click",function(){
  console.log("Hello")
})