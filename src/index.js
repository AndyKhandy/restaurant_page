import "./css/index.css";

import loadHomePage from "./homePage";

import homeImg1 from "./img/main-restaurant.jpg";
import logo from "./img/logo.png";



const contentDiv = document.querySelector("#content");
const homeBtn = document.querySelector("#main-home-btn");
const aboutBtn = document.querySelector("#main-about-btn");
const menuBtn = document.querySelector("#main-menu-btn");

function clearContent()
{
    contentDiv.innerHTML = "";
}

window.addEventListener("DOMContentLoaded",()=>{
    loadHomePage(contentDiv, homeImg1, logo);
})

homeBtn.addEventListener("click", ()=>{
    clearContent();
    loadHomePage(contentDiv, homeImg1, logo);
});

aboutBtn.addEventListener("click", ()=>{
    clearContent();
});

menuBtn.addEventListener("click", ()=>{
    clearContent();
});

