import loadHomePage from "./homePage";
import img from "./img/main-restaurant.jpg";
import "./css/index.css";

window.addEventListener("DOMContentLoaded",()=>{
    const content = document.querySelector("#content");
    loadHomePage(content, img);
})