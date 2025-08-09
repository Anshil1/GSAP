var it=gsap.timeline()

it.from("#page1 #box1",{
  y:20,
  duration:2,
  delay:0.5,
  rotate:360,
  scale:0,
  scrollTrigger:{
    trigger:"#page1 #box1",
    scroller:"body",
    markers:true,
    
  }

})
it.from("#page2 #box1",{
  y:20,
  duration:2,
  rotate:360,
  scale:0,
  scrollTrigger:{
    trigger:"#page2 #box1",
    scroller:"body",
    markers:true,
    start:"top 60%",
    end:"top 30%",
    scrub:2,
  }
})
it.from("#page3 #box1",{
  y:20,
  duration:2,
  rotate:360,
  scale:0,
  scrollTrigger:{
    trigger:"#page3 #box1",
    scroller:"body",
    markers:true,
    start:"top 80%",
    end:"top 60%",
    scrub:2,

  }
})
