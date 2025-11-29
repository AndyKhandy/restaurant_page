import loadHomePage from "./homePage";
import homeImg1 from "./img/main-restaurant.jpg";
import logo from "./img/logo.png";
import "./css/index.css";

window.addEventListener("DOMContentLoaded",()=>{
    const content = document.querySelector("#content");
    loadHomePage(content, homeImg1, logo);
})