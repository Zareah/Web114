// Zareah Stiles-Steel Final exam
// 12/04/2026

"use strict";

let bundle = {
    name: "***",
    town: "***",
    vehicle: "***",
    creature: "***",
    object: "****"
};

let numBeasts = Math.floor(Math.random() * 100) + 1;
let chances = Math.floor(Math.random() * 50) + 1;

const form = document.querySelector("#storyForm");

const nameForm = document.querySelector("#nameInput");
const townInput = document.querySelector("#townInput");
const vehicleInput = document.querySelector("#vehicleInput");
const creatureInput = document.querySelector("#creatureInput");
const objectInput = document.querySelector("#objectInput");

const nameDisplay = document.querySelector("#name");
const townForm = document.querySelector("#town");
const vehicleForm = document.querySelector("#vehicle");
const creatureForm = document.querySelector("#creature");
const objectForm = document.querySelector("#object");

const message = document.querySelector("#message");
const greeting = document.querySelector("#greeting");

function showStoryInfo(bundleStuff){
    nameDisplay.textContent = bundleStuff.name;
    townForm.textContent = bundleStuff.town;
    vehicleForm.textContent = bundleStuff.vehicle;
    creatureForm.textContent = bundleStuff.creature;
    objectForm.textContent = bundleStuff.object;
}

form.addEventListener("submit", function(submitForm){
submitForm.preventDefault();
    
const newBundle = {
        name: nameForm.value,
        town: townInput.value,
        vehicle: vehicleInput.value,
        creature: creatureInput.value,
        object: objectInput.value
    };

    showStoryInfo(newBundle);

    if (vehicleInput.value === "boat") {
        message.src = "loser.jpg";
        message.alt = `Oh no...so close.`
        alert(`You're on land in the middle of a huanted town...Why a BOAT??!?!?!`)
    }
    else if (numBeasts > 63) {
        message.src = "loser.jpg";
        message.alt = `You Lost, buddy.`
        alert(`You got attacked by ${numBeasts} ${newBundle.creature}! No way you were gonna make it.`);
    }
    else{
        message.src = "winner.jpg";
        message.alt = `You made it out that crazy town!`;

    greeting.textContent = `So, your in a desolate waste town called ${newBundle.town}. Where your best friend ${newBundle.name} went missing 3 weeks ago.
     You slowly walk up to the only working street light when.... !!!WHOOOSH!!! ${numBeasts} violent ${newBundle.creature} emerges from the darkness and chases you.
     You dash for you life down the eerily drabby alley. The ${newBundle.creature} are gaining on you and you grab the nearest object, a ${newBundle.object}. 
     You swing it at the ${newBundle.creature} and it swat the creatures and dash to the closets getaway vehicle, which happened to be a ${newBundle.vehicle}. You hotwire it and drive off into the sunset`;
      greeting.style.color = "White";
      greeting.style.backgroundColor = "Black";

    };

    form.reset();
})
