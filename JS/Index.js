
const main$logo = document.getElementById("main$logo");
main$logo.addEventListener("click", ()=>{
    window.location.href = "Index.html";
})


const main$header = document.getElementById("main$header");
window.addEventListener("scroll", ()=>{
    if (window.scrollY > 50) {
        main$header.classList.remove("main--header");
        main$header.classList.add("main--header-scroll");
    }
    if (window.scrollY < 50) {
        main$header.classList.remove("main--header-scroll");
        main$header.classList.add("main--header");
    }
});

const nav$link = document.getElementById("nav$link");
function onsidebar(){nav$link.style.display = "block";}
function offsidebar(){
    nav$link.style.display = "none";
    window.addEventListener("resize", ()=>{
        if (window.innerWidth > 1200) {nav$link.style.display = "block";}
        else if(window.innerWidth < 1200){nav$link.style.display = "none";}
    });
}

const search$form = document.getElementById("search$form");
const search$input = document.getElementById("search$input");
const search$btn = document.getElementById("search$btn");
search$form.addEventListener("submit", (e)=>{
    e.preventDefault();
    search$btn.addEventListener("click",()=>{
        if (search$input.value == "") {
            window.alert("enter a prompt to search");
        }
    });
});



const main$img = document.getElementById("main$img");
const black = document.getElementById("black");
const orange = document.getElementById("orange");
const grey = document.getElementById("grey");
const blue = document.getElementById("blue");
const green = document.getElementById("green");

orange.addEventListener("click", ()=>{main$img.setAttribute('src', 'IMG/bag_1.png');});
black.addEventListener("click", ()=>{main$img.setAttribute('src', 'IMG/bag.png');});
blue.addEventListener("click", ()=>{main$img.setAttribute('src', 'IMG/bag_2.png');});
green.addEventListener("click", ()=>{main$img.setAttribute('src', 'IMG/bag_3.png');});
grey.addEventListener("click", ()=>{main$img.setAttribute('src', 'IMG/bag_4.png');});


const cart$container = document.getElementById("cart$container");
const cart$btn = document.getElementById("cart$btn");
cart$btn.addEventListener("click", ()=>{cart$container.style.display = "block";});
const closeCart = document.getElementById("closeCart");
closeCart.addEventListener("click", ()=>{cart$container.style.display = "none";});
// const cartmobile$btn = document.getElementById("cartmobile$btn");
// cartmobile$btn.addEventListener("click", ()=>{cart$container.style.display = "block";});



const subscribe$form = document.getElementById("subscribe$btn");
const subscribe$input = document.getElementById("subscribe$input");
subscribe$form.addEventListener("submit", ()=>{
    if (subscribe$input.value == "") {
        alert("Pleas Enter your Email");
    }
});



