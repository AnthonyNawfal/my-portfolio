const discord_id = "1105623523835269153";
const api_url = `https://api.lanyard.rest/v1/users/${discord_id}`;

const albumArt = document.querySelector("#album-art");
const songEl = document.querySelector("#song");
const artistEl = document.querySelector("#artist");
const nowPlayingLabel = document.querySelector("#now-playing-label");

const statusDot = document.querySelector("#status-dot");
const statusText = document.querySelector("#status-text");
const activityText = document.querySelector("#activity-text");

const statusColors = {
    online: "#3ba55d",
    idle: "#faa81a",
    dnd: "#ed4245",
    offline: "#747f8d"
};

const statusLabels = {
    online: "Online",
    idle: "Idle",
    dnd: "Do Not Disturb",
    offline: "Offline"
};

function updateStatus(data) {
    if (!statusDot) return;

    statusDot.style.backgroundColor = statusColors[data.discord_status];
    statusText.textContent = statusLabels[data.discord_status];

    const game = data.activities.find(function (activity) {
        return activity.type ===0;
    });

    activityText.textContent = game ? "Playing " + game.name : "";

}

async function updateNowPlaying() {
    try{
        const response = await fetch(api_url);
        const json = await response.json();
        const data = json.data;
        updateStatus(data);
        
        if (data.listening_to_spotify) {
            songEl.textContent = data.spotify.song;
            artistEl.textContent = data.spotify.artist;
            albumArt.src = data.spotify.album_art_url;
            albumArt.style.display = "block";
            nowPlayingLabel.style.display = "block";
        } else {
            songEl.textContent = "Not listening to Spotify";
            artistEl.textContent = "";
            albumArt.style.display = "none";
            nowPlayingLabel.style.display = "none";
        }
    } catch (error) {
        console.error("Couldn't load Spotify data:", error);
    }
}

updateNowPlaying();
setInterval(updateNowPlaying, 5000);

const backToTop = document.querySelector("#back-to-top");
window.addEventListener("scroll", function() {
    if (window.scrollY > 300) {
        backToTop.classList.remove("hidden");
    } else {
        backToTop.classList.add("hidden");
    }

});