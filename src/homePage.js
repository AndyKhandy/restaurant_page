import "./css/homePage.css";
import homeImg1 from "./img/main-restaurant.jpg";
import logo from "./img/logo.png";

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
    description.classList.add("description", "flex");

    let descriptionText = document.createElement("p");
    descriptionText.textContent = "Enjoy a dazzling arrangement of Pokemon style dishes based on Pokemon Sun and Moon by yours truely Mallow. Visited by the 4 Kahuna's of the Alolan Region and Tapu Koko";

    let mainImg = document.createElement("img");
    mainImg.id = "main-img";
    mainImg.src = homeImg1;

    description.appendChild(descriptionText);
    description.appendChild(mainImg);

    contentDiv.appendChild(fullTitle);
    contentDiv.appendChild(description);
}