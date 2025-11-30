import berry from "./img/menu/berry.png";
import lycheeDrink from "./img/menu/drink.png";
import noodles from "./img/menu/firey-noodles.png";
import snowCone from "./img/menu/pika-cone.png";
import milkSnack from "./img/menu/snorlax-panda.png";

import "./css/menu.css";

export default function loadMenuPage(contentDiv)
{
        let fullTitle = document.createElement("div");
    
        let title = document.createElement("h1");
        title.id = "menuName";
        title.textContent = "Our Choices";
    
        let titleImg = document.createElement("img");
        titleImg.src = berry;
    
        fullTitle.classList.add("flex");
        fullTitle.id = "full-title";

        fullTitle.appendChild(title);
        fullTitle.appendChild(titleImg);

        contentDiv.appendChild(fullTitle);

       const items = [
        { img: noodles, text: "Wela Volcano Noodles - $4.50", describe: "A noodle bowl made with Wela Volcano seasonings. Inspired by the heat found on Akala Island.", color: "rgb(201, 40, 40)" },
        { img: milkSnack, text: "Moomoo Milk Bites - $3.50", describe: "Small snacks made with Moomoo Milk. A light treat popular with travelers in Alola.", color: "rgb(67, 45, 2)" },
        { img: snowCone, text: "100 Million Volts Snow Cone - $4.00", describe: "A cold treat shaped like Pikachu’s famous move. Sweet syrup over fine ice.", color: "rgb(143, 92, 34)"},
        { img: lycheeDrink, text: "Bounsweet's Dance - $3.50", describe: "A fruit drink flavored with lychee and Bounsweet-inspired sweetness.", color: "rgb(126, 13, 111)"}
    ];

    items.forEach(item => contentDiv.appendChild(createOption(item.img,item.text,item.describe,item.color)));
}

function createOption(optionImg, optionMainText, optionSideText, color)
{
    let option = document.createElement("div");
    option.classList.add("description", "flex", "menu");

    let img = document.createElement("img");
    img.classList.add("item");
    img.src = optionImg;

    let fullOptionDescription = document.createElement("div");
    fullOptionDescription.classList.add("show-hover");

    let optionTitle = document.createElement("h2");
    optionTitle.textContent = optionMainText;
    optionTitle.classList.add("show-hover");
    optionTitle.style.color = color;

    let optionDescription = document.createElement("p");
    optionDescription.textContent = optionSideText;

    fullOptionDescription.appendChild(optionTitle);
    fullOptionDescription.appendChild(optionDescription);

    option.appendChild(img);
    option.appendChild(fullOptionDescription);

    return option;
}