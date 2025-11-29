import loadHomePage from "./homePage";
import homeImg1 from "./img/main-restaurant.jpg";
import homeImg2 from "./img/z-crystal.png";
import "./css/index.css";

window.addEventListener("DOMContentLoaded",()=>{
    const content = document.querySelector("#content");
    loadHomePage(content, homeImg1, homeImg2);
})