const emotes = new Map();

emotes.set(":tigerBall:","images/tiger-ball.png");
emotes.set(":ptIcon:","images/pt-icon.png");

const container = document.getElementById("emoted");
container.innerHTML = container.innerHTML.replaceAll(/:\w+:/g, (match) => {
    if(emotes.has(match)) {
        return `<img src="${emotes.get(match)}" alt="${match}">`;
    }
    return match;
})