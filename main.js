const header = document.querySelector("header");

const footer = document.querySelector("footer");
//create navbar
const navBar = document.createElement("nav");
header.appendChild(navBar);
navBar.style.display = "Flex";
navBar.style.justifyContent = "space-between";
navBar.style.alignItems = "center";
navBar.style.backgroundImage = "url('navbarbg.jpg')";
navBar.style.backgroundSize = "cover";
navBar.style.backgroundRepeat = "no-repeat";
navBar.style.color = "white";
navBar.style.height = "7rem";
navBar.style.overflow = "hidden";

//create logo
const logo = document.createElement("h2");
logo.textContent = "Stellar";
//logo styles
logo.style.color = "white";
logo.style.fontSize = "3rem";
logo.style.paddingLeft = "1rem";
logo.style.fontWeight = "900";

navBar.appendChild(logo);

//create ul
const ul = document.createElement("ul");
ul.style.display = "flex";
ul.style.alignItems = "center";
ul.style.justifyContent = "space-between";
ul.style.gap = "5rem";
ul.style.fontSize = "1.7rem";
ul.style.fontWeight = "900";
ul.style.paddingRight = "4rem";
ul.style.listStyle = "none";
navBar.appendChild(ul);

//create hamburger bar

const hamburger = document.createElement("button");
hamburger.textContent = "☰";
hamburger.style.fontSize = "3rem";
hamburger.style.fontWeight = "900";
hamburger.style.color = "white";
hamburger.style.backgroundColor = "transparent";
hamburger.style.border = "none";
hamburger.style.cursor = "pointer";
hamburger.style.paddingRight = "1rem";
navBar.appendChild(hamburger);

//create li then put in ul
const items = [
  { type: "link", text: "Home", href: "#" },
  { type: "link", text: "About", href: "#about" },
  { type: "link", text: "More", href: "#more" },
];

items.forEach((item) => {
  const li = document.createElement("li");
  if (item.type === "link") {
    const a = document.createElement("a");
    a.textContent = item.text;
    a.href = item.href;
    a.style.textDecoration = "none";
    a.style.color = "white";
    li.appendChild(a);
  }
  ul.appendChild(li);
});
//main
navBar.appendChild(hamburger);
const main = document.querySelector("main");

const containerOfCards = document.createElement("div");
main.appendChild(containerOfCards);

containerOfCards.style.display = "flex";
containerOfCards.style.width = "100%";
containerOfCards.style.justifyContent = "space-evenly";
containerOfCards.style.alignItems = "center";
containerOfCards.style.gap = "3rem";
containerOfCards.style.paddingTop = "15rem";
containerOfCards.style.flexWrap = "wrap";

for (let i = 0; i < 6; i++) {
  const card = document.createElement("div");
  const prg = document.createElement("p");

  card.style.width = "25%";
  card.style.height = "25%";
  card.style.backgroundColor = "black";
  card.style.borderRadius = "3rem";
  card.style.overflow = "hidden";

  const img1 = document.createElement("img");
  img1.src =
    "https://cdn.mos.cms.futurecdn.net/LNAm66BstSr7n6HsLPN7Bk-1200-80.jpg";
  img1.alt = "image of andromeda galaxy";
  img1.style.width = "100%";
  img1.style.height = "auto";
  img1.style.display = "block";
  card.appendChild(img1);
  prg.style.color = "white";
  prg.style.fontSize = "1.4rem";
  prg.textContent =
    "the Andromeda Galaxy (M31 or NGC 224) is the closest large spiral galaxy to the Milky Way, located about 2.5 million light-years away. It's the only galaxy visible to the naked eye from Earth as a faint, fuzzy patch. Andromeda is important for understanding our own Milky Way,";

  card.appendChild(prg);

  containerOfCards.appendChild(card);
}
function handleResponsiveLayout() {
  if (window.innerWidth <= 700) {
    hamburger.style.display = "block";
    ul.style.display = "none";
    const cards = containerOfCards.querySelectorAll("div");

    hamburger.addEventListener("click", () => {
      if (ul.style.display === "none") {
        ul.style.display = "flex";
        ul.style.flexDirection = "row"; // stacked for mobile
        ul.style.gap = "1rem";
        navBar.style.display = "block";
      } else {
        ul.style.display = "none";
      }
      navBar.appendChild(ul2);
    });

    containerOfCards.style.flexDirection = "column";
    cards.forEach((card) => {
      card.style.width = "70%";
      card.style.height = "auto";
    });
  } else {
    ul.style.display = "flex";
    hamburger.style.display = "none";
  }
}

handleResponsiveLayout();
window.addEventListener("resize", handleResponsiveLayout);
