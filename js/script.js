/* MENU 
-------------- ----------------------------------  */
document.addEventListener("DOMContentLoaded", function() {
    const hamburger = document.querySelector(".hamburger");
    const menu = document.querySelector(".menu");

    hamburger.addEventListener("click", function() {
        menu.classList.toggle("open");
        hamburger.classList.toggle("active");
    });
});

/* SLIDER 
------------------------------------------------  */
const images = [
    "images/main-cat.png",
    "images/main-owl.png",
    "images/main-cracken.png"
];

let current = 0;
const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
let showingFirst = true;

setInterval(() => {
    const next = (current + 1) % images.length;

    if (showingFirst) {
        slide2.src = images[next];
        slide2.classList.add("active");
        slide1.classList.remove("active");
    } else {
        slide1.src = images[next];
        slide1.classList.add("active");
        slide2.classList.remove("active");
    }

    showingFirst = !showingFirst;
    current = next;
}, 5000);

/*  
------------------------------------------------  */
// 監視したいセクション
const targets = document.querySelectorAll('#about, #item, #contact');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-show');
            observer.unobserve(entry.target)
        }
    });
}, {
    threshold: 0.1
});

targets.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});


/*const options = {
    threshold: 0.2 //20%
};

// 交差したときに実行する関数
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.animate(
                {
                    opacity: [0,1],
                    
                },
                {
                    duration: 1200,
                    easing: "ease-out",
                    fill: "forwards"
                }
            );
            observer.unobserve(entry.target); //一度だけ再生
        }
    });
}, options);

// 対象に.fade-in を追加し、監視歌詞開始
targets.forEach(section => {
    observer.observe(section);
});*/