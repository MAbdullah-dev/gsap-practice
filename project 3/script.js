let tl = gsap.timeline();

function time() {
    let a = 0;
    setInterval(function () {
        a = a + Math.floor(Math.random() * 15);
        if (a < 100) {
            document.querySelector("#loader h1").innerHTML = a + "%";
        } else {
            a = 100;
            document.querySelector("#loader h1").innerHTML = a + "%";
            // clearInterval(interval);
        }
    }, 150);
}

tl.to("#loader h1", {
    delay: 0.5,
    duration: 1,
    onStart: time() // Passing the function reference
});

tl.to("#loader", {
    top: "-100vh",
    delay: 0.9,
    duration: 1.5
});

tl.to("#page1 h1", {
    transform: "translateX(-100%)", // Fixing the typo here
    fontWeight: 100,
    scrollTrigger: {
        trigger: "#page1",
        scroller: "body",
        // markers: true,
        start: "top 0",
        end: "top -200%",
        scrub: 2,
        pin: true
    }
});

