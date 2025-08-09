var it=gsap.timeline()

it.from("h2",{
  y:-30,
  duration:1,
  delay:0.3,
  opacity:0,
})
it.from("h3",{
  y:-25,
  duration:1,
  // delay:0.5,
  opacity:0,
  stagger:0.3,
})