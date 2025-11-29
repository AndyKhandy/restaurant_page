import firstImage from "./img/about-restaurant-home.jpg";
import secondImage from "./img/about-restaurant-mallow.jpg";
import lastImage from "./img/about-restaurant-everyone.jpg";
import pokemon from "./img/bounsweet.png";

import "./css/about.css";

export default function loadAboutPage(contentDiv)
{
        contentDiv.classList.add("about");
        let fullTitle = document.createElement("div");
    
        let title = document.createElement("h1");
        title.id = "aboutName";
        title.textContent = "Our Beginnings";
    
        let titleImg = document.createElement("img");
        titleImg.src = pokemon;
    
        fullTitle.classList.add("flex");
        fullTitle.id = "full-title";
        fullTitle.appendChild(title);
        fullTitle.appendChild(titleImg);
    
        let fullDescription = document.createElement("div");


        //START SECTION 

        let startDescription = document.createElement("div");
        startDescription.classList.add("description", "flex", "about");
    
        let startDescriptionText = document.createElement("p");
        startDescriptionText.textContent = "Pokeium Z first started as Mallow’s family restaurant by her father, Abe. He cooked for travelers using local Alolan plants, and soon enough, his food became so popular he opened a small restaurant in Konikoni City.";
    
        let startImg = document.createElement("img");
        startImg.id = "main-img";
        startImg.src = firstImage;

        startDescription.appendChild(startDescriptionText);
        startDescription.appendChild(startImg);

        //MIDDLE SECTION

        let middleDescription = document.createElement("div");
        middleDescription.classList.add("description","reverse", "flex", "about");

        let middleDescriptionText = document.createElement("p");
        middleDescriptionText.textContent = "Abe built the restaurant around fresh ingredients from Akala Island. Mallow grew up helping him gather plants and prepare meals. As she trained to become a Trial Captain, she also learned to improve the family recipes.";
    
        let middleImg = document.createElement("img");
        middleImg.id = "middle-img";
        middleImg.src = secondImage;

        middleDescription.appendChild(middleDescriptionText);
        middleDescription.appendChild(middleImg);

        //FINAL SECTION

         let endDescription = document.createElement("div");
        endDescription.classList.add("description", "flex", "about");

        let endDescriptionText = document.createElement("p");
        endDescriptionText.textContent = "The restaurant is still run by Abe and Mallow. It serves meals inspired by Alolan cooking and local farms. Travelers, families, and Trial-goers visit for simple, fresh dishes. It continues to be an important spot for the community on Akala Island.";
    
        let endImg = document.createElement("img");
        endImg.id = "middle-img";
        endImg.src = lastImage;

        endDescription.appendChild(endDescriptionText);
        endDescription.appendChild(endImg);

        fullDescription.appendChild(startDescription);
        fullDescription.appendChild(middleDescription);
        fullDescription.appendChild(endDescription);
    
        contentDiv.appendChild(fullTitle);
        contentDiv.appendChild(fullDescription);
}