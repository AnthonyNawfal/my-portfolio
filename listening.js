const discord_id = "1105623523835269153";
const api_url = `https://api.lanyard.rest/v1/users/${discord_id}`;

const albumArt = document.querySelector("#album-art");
const songEl = document.querySelector("#song");
const artistEl = document.querySelector("#artist");
const nowPlayingLabel = document.querySelector("#now-platying-label");

async function updateNowPlaying() {
    try{
        const response = await fetch(api_url);
        const json = await response.json();
        const data = json.data;
        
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