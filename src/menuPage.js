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
        { img: noodles, text: "Wela Volcano Noodles - $4.50" },
        { img: milkSnack, text: "Moomoo Milk Bites - $3.50" },
        { img: snowCone, text: "100 Million Volts Snow Cone - $4.00" },
        { img: lycheeDrink, text: "Bounsweet's Dance - $3.50" }
    ];

    items.forEach(item => contentDiv.appendChild(createOption(item.img,item.text)));
}

function createOption(optionImg, optionText)
{
    let option = document.createElement("div");
    option.classList.add("description", "flex", "menu");

    let img = document.createElement("img");
    img.classList.add("item");
    img.src = optionImg;

    let optionDescription = document.createElement("h2");
    optionDescription.textContent = optionText;

    option.appendChild(img);
    option.appendChild(optionDescription);

    return option;
}