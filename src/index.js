import "./css/index.css";

import loadHomePage from "./homePage";
import loadAboutPage from "./aboutPage";
import loadMenuPage from "./menuPage";

const contentDiv = document.querySelector("#content");
const homeBtn = document.querySelector("#main-home-btn");
const aboutBtn = document.querySelector("#main-about-btn");
const menuBtn = document.querySelector("#main-menu-btn");

function clearContent()
{
    contentDiv.innerHTML = "";
}

window.addEventListener("DOMContentLoaded",()=>{
    loadHomePage(contentDiv);
})

homeBtn.addEventListener("click", ()=>{
    clearContent();
    loadHomePage(contentDiv);
});

aboutBtn.addEventListener("click", ()=>{
    clearContent();
    loadAboutPage(contentDiv);
});

menuBtn.addEventListener("click", ()=>{
    clearContent();
    loadMenuPage(contentDiv);
});

