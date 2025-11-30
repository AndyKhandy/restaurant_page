import "./css/homePage.css";
import homeImg1 from "./img/main-restaurant.jpg";
import logo from "./img/logo.png";
import tapus from "./img/tapus.png";
import lunala from "./img/lunala.jpg";
import sogalleo from "./img/sogalleo.jpg";

export default function loadHomePage(contentDiv)
{
    let fullTitle = document.createElement("div");

    let title = document.createElement("h1");
    title.id = "restaurantName";
    title.textContent = "Pokeium Z";

    let titleImg = document.createElement("img");
    titleImg.src = logo;

    fullTitle.classList.add("flex");
    fullTitle.id = "full-title";
    fullTitle.appendChild(title);
    fullTitle.appendChild(titleImg);

    let description = document.createElement("div");
    description.classList.add("description");

    let descriptionText = document.createElement("p");
    descriptionText.textContent = "Enjoy a dazzling arrangement of Pokemon style dishes based on Pokemon Sun and Moon by yours truely Mallow. Visited by the 4 Kahuna's of the Alolan Region and Tapu Koko";

    let mainImg = document.createElement("img");
    mainImg.id = "main-img";
    mainImg.src = homeImg1;

    description.appendChild(descriptionText);
    description.appendChild(mainImg);

    let photos = document.createElement("div");
    photos.classList.add("photos");

    let tapuImg = document.createElement("img");
    tapuImg.id = "tapu";
    tapuImg.src = tapus;

    let lunalaImg = document.createElement("img");
    lunalaImg.id = "lunala";
    lunalaImg.src = lunala;

    let sogalleoImg = document.createElement("img");
    sogalleoImg.id = "sogalleo";
    sogalleoImg.src = sogalleo;

    photos.appendChild(tapuImg);
    photos.appendChild(lunalaImg);
    photos.appendChild(sogalleoImg);


    contentDiv.appendChild(fullTitle);
    contentDiv.appendChild(description);
    contentDiv.appendChild(photos);
}