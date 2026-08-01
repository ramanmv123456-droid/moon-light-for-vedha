const hero = document.querySelector(".hero");
const story = document.querySelector(".story");

const startButton = document.getElementById("startButton");
const nextButton = document.getElementById("nextButton");
const storyText = document.getElementById("storyText");

const pages = [

`The moon asked me...
"Who are you looking for tonight?"

I smiled and answered...

Vedha 🌸`,

`A tiny cat wandered under the moonlight.

It carried something precious.

A message written only for one person.`,

`Dear Vedha kuttiiiii,

Sometimes the smallest moments become the biggest memories.

Every smile of yours makes someone's day brighter.

That someone is Raman ❤️`,

`Thank you for being exactly who you are.

Stay happy.

Stay beautiful.

Stay the amazing Vedha kuttiiiiii I know. 🌸`,

`Happy Girlfriend's Day vedha kuttiiiiiii❤️

From

Raman 💖`

];

let current = 0;

startButton.addEventListener("click", () => {

hero.style.display = "none";

story.classList.remove("hidden");
story.classList.add("active");

storyText.innerHTML = pages[0];

});

nextButton.addEventListener("click", () => {

current++;

if(current < pages.length){

storyText.innerHTML = pages[current];

}else{

nextButton.innerHTML = "❤️ The End ❤️";

nextButton.disabled = true;

}

});