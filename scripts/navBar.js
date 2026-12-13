var navBar = document.createElement("navBar");
navBar.innerHTML = 
    `<p>
        <a href="index.html">Home</a>  |  
        <a href="events.html">Events</a>  |  
        <a href="news_board.html">News Board</a>  |  
        <a href="world_info.html">World Info</a>  |  
        <a href="files.html">Files</a>
    </p>`;

document.getElementById("navBar").appendChild(navBar);