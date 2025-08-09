// gsap.to(".box1",{
//   x:800,
//   rotate:360,
//   duration:1.5,
//   delay:1
// })
// gsap.to(".box2",{
//   x:800,
//   backgroundColor:"white",
//   duration:1.5,
//   delay:2.5
// })
// gsap.to(".box3",{
//   x:800,
//   duration:1.5,
//   delay:4,
//   borderRadius:"50%"
// })

var it=gsap.timeline()
it.to(".box1",{
  y:400,
  duration:1,
  delay:0.5,
  // borderRadius:"50%",
  repeat:-1,
  yoyo:true,
})
it.to(".box2",{
  y:400,
  duration:1,
  delay:0.5,
  repeat:-1,
  yoyo:true,
  
})
it.to(".box3",{
  y:400,
  duration:1,
  delay:0.5,
  rotate:360,
  // borderRadius:"50%",
  repeat:-1,
  yoyo:true,
})