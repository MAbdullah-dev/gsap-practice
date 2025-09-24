let tl= gsap.timeline();

tl.from(".navbar img,.navbar h3,.navbar h4,.navbar button",{
    y:-100,
    duration:1,
    delay:0.5,
    opacity:0,
    stagger:0.2,
    
});
tl.from("#main h1",{
    y:40,
    // duration:1,
    // delay:0.5,
    opacity:0,
    stagger:0.3,
    
});
tl.from("#main>img",{
    scale:0,
    opacity:0,

})
tl.from("#main h5",{
    scale:0,
    opacity:0,

})
tl.to("#main h5",{
   y:20,
   repeat:-1,
   duration:1,
   yoyo:true,

})