const discord_id = "1105623523835269153";
const api_url = `https://api.lanyard.rest/v1/users/${discord_id}`;

const albumArt = document.querySelector("#album-art");
const songEl = document.querySelector("#song");
const artistEl = document.querySelector("#artist");
const genreEl = document.querySelector("#song-genre");

let lastArtist = "";

async function updateGenre(artist) {
    try{
        const AudioDB_url =`https://www.theaudiodb.com/api/v1/json/123/search.php?s=${encodeURIComponent(artist)}`
        const response = await fetch(AudioDB_url);
        const json = await response.json();
        console.log(json);

        if (json.artists && json.artists[0].strGenre) {
            genreEl.textContent = json.artist[0].strGenre;
        } else {
            genreEl.textContent = "Unknown";
        }
    } catch (error) {
        console.error("Couldn't load genre data:", error);
        genreEl.textContent = "Unknown";
    }
}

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
            const mainArtist = data.spotify.artist.split(",")[0];
            if (mainArtist !== lastArtist) {
                lastArtist = mainArtist;
                updateGenre(mainArtist);
            }
        } else {
            songEl.textContent = "Not listening to Spotify";
            artistEl.textContent = "";
            albumArt.style.display = "none";
            genreEl.textContent = "";
            lastArtist = "";
        }
    } catch (error) {
        console.error("Couldn't load Spotify data:", error);
    }
}

updateNowPlaying();
setInterval(updateNowPlaying, 5000);
