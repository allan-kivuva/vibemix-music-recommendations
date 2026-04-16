const form = document.getElementById("moodForm");
const input = document.getElementById("input");
const results = document.getElementById("results");

const moodMap = {
    sad: "sad emotional heartbreak songs",
    happy: "hype upbeat songs",
    excited: "party high energy songs",
    angry: "intense rock metal songs",
    chill: "lofi chill beats",
    relaxed: "calm ambient music",
    romantic: "romantic love songs",
    energetic: "workout gym hype songs"
};

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    let mood = input.value.trim().toLowerCase();
    if (!mood) return;

    let searchTerm = moodMap[mood] || mood + " music";

    results.innerHTML = "<p>Loading music...</p>";

    try {
        const response = await fetch(
            `https://itunes.apple.com/search?t+erm=${encodeURIComponent(searchTerm)}&media=music&limit=20`
        );

        if (!response.ok) {
            throw new Error("Failed to fetch");
        }

        const data = await response.json();

        displayResults(data.results || []);
    } catch (error) {
        console.error("Error:", error);
        results.innerHTML = "<p>Something went wrong. Try again.</p>";
    }
});

function displayResults(songs) {
    results.innerHTML = "";

    if (!songs || songs.length === 0) {
        results.innerHTML = "<p>No music found. Try another mood!</p>";
        return;
    }

   songs.forEach(song => {
    if (!song.previewUrl) return;

    const div = document.createElement("div");
    div.classList.add("song");

    const highResArt = song.artworkUrl100.replace("100x100", "500x500");

    div.innerHTML = `
        <img src="${highResArt}" class="album-art" alt="Album Art"/>
        <p><strong>${song.trackName}</strong></p>
        <p>${song.artistName}</p>
        <audio controls src="${song.previewUrl}"></audio>
    `;

    results.appendChild(div);
});}