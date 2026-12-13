const emotes = new Map();

emotes.set(":tigerBall:","images/tiger-ball.png");
emotes.set(":ptIcon:","images/icons/prowlthru-icon.png");
emotes.set(":twitchIcon:","images/icons/twitch-icon.png");

const container = document.getElementById("emoted");
container.innerHTML = container.innerHTML.replaceAll(/:\w+:/g, (match) => {
    if(emotes.has(match)) {
        return `<img class="emote_size" src="${emotes.get(match)}" alt="${match}">`;
    }
    return match;
})