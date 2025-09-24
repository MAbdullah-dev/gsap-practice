tl=gsap.timeline();

tl.from("#navbar",{
    opacity:0,
    delay:0.3,
})

tl.from("#navbar .left h1,#navbar .mid h3,#navbar .right h3",{
    y:-100,
    duration:1,
    delay:0.5,
    stagger:0.3,

})
tl.from(".container #left h1",{
    x:-600,
    opacity:0,
    // duration:1,
    stagger:0.5,

})
tl.from(".container #right img",{
    scale:0.3,
    opacity:0,
})

gsap.from("#page2 .box",{
    scale:0,
    opacity:0,
    duration:1,
    stagger:0.3,
    scrollTrigger:{
        trigger:"#page2 .box",
        scroller:"body",
        markers:true,
        start:"top 70%"
    }
})