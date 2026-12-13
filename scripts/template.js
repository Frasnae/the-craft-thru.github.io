var navBar = document.createElement("navBar");
navBar.innerHTML = 
    `<p>
        <a href="index.html">HOME</a>  :tigerBall: 
        <a href="rules.html">RULES</a>  :tigerBall:  
        <a href="events.html">EVENTS</a>  :tigerBall:  
        <a href="news_board.html">NEWS BOARD</a>  :tigerBall:  
        <a href="world_info.html">WORLD INFO</a>  :tigerBall:  
        <a href="files.html">FILES</a>
    </p>`;

document.getElementById("navBar").appendChild(navBar);

var footer = document.createElement("footer");
footer.innerHTML =
    `<p>Check out <b>Taehoongie!</b></p>

    <a href="https://twitch.tv/taehoongie" 
        target="_blank" 
        rel="noopener noreferrer">
        Twitch
    </a>
    <a href="https://x.com/taehoongieVT" 
        target="_blank" 
        rel="noopener noreferrer">
        Twitter
    </a>
    <a href="https://www.youtube.com/@TaehoongieVT" 
        target="_blank" 
        rel="noopener noreferrer">
        YouTube
    </a>
    <a href="https://www.instagram.com/taehoongie" 
        target="_blank" 
        rel="noopener noreferrer">
        Instagram
    </a>
    <a href="https://www.tiktok.com/@taehoongievt" 
        target="_blank" 
        rel="noopener noreferrer">
        TikTok
    </a>`

document.getElementById("footer").appendChild(footer);