export default function loadHomePage(contentDiv, img)
{
    let title = document.createElement("h1");
    title.id = "restaurantName";
    title.textContent = "Pokeium Z";

    let description = document.createElement("div");
    description.class = description;

    let descriptionText = document.createElement("p");
    descriptionText.textContent = "Enjoy a dazzling arrangement of Pokemon style dishes based on Pokemon Sun and Moon by yours truely Mallow. Visited by the 4 Kahuna's of the Alolan Region and Tapu Koko";

    let mainImg = document.createElement("img");
    mainImg.src = img;

    description.appendChild(descriptionText);
    description.appendChild(mainImg);

    contentDiv.appendChild(title);
    contentDiv.appendChild(description);

}