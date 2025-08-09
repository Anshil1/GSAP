var path=`M 10 100 Q 600 100 1210 100`
var endpath=`M 10 100 Q 600 100 1210 100`

var string=document.querySelector("#string")

// string.addEventListener("mouseenter",function(dets){
//   console.log(dets)
// })
// string.addEventListener("mouseleave",function(){
//   console.log("leaved")
// })
string.addEventListener("mousemove",function(dets){
  path=`M 10 100 Q ${dets.x} ${dets.y} 1210 100`
  gsap.to("svg path",{
    attr:{d:path},
    duration:0.1,
    ease:"power3.out"
  })
})
string.addEventListener("mouseleave",function(){
  gsap.to("svg path",{
    attr:{d:endpath},
    duration:0.8,
    ease:"elastic.out(1,0.3)"
  })
})