import "./css/homePage.css";

export default function loadHomePage(contentDiv, img1, img2)
{
    let fullTitle = document.createElement("div");

    let title = document.createElement("h1");
    title.id = "restaurantName";
    title.textContent = "Pokeium Z";

    let titleImg = document.createElement("img");
    titleImg.src = img2;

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
    mainImg.src = img1;

    description.appendChild(descriptionText);
    description.appendChild(mainImg);

    contentDiv.appendChild(fullTitle);
    contentDiv.appendChild(description);

}