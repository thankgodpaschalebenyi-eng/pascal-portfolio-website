const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
        navLinks.classList.toggle("show");
    });
}

// =========================
// MUSIC PLAYER
// =========================

const songs = [
    {
        title: "God's Willing",
        artist: "Phyno ft. Runtown",
        file: "songs/Phyno-Ft-Runtown-Gods-Willing (1).mp3"
    },

    {
        title: "Shakara",
        artist: "Ice Prince ft. CKay",
        file: "songs/Ice_Prince_Ft_Ckay_-_Shakara_Bonus_.mp3"
    },

    {
        title: "Let It Breathe",
        artist: "Gunna ft. Roddy Ricch",
        file: "songs/Gunna_-_let_it_breathe_feat_Roddy_Ricch__@BaseNaija.mp3"
    },

    {
        title: "Home Alone",
        artist: "Olivetheboy",
        file: "songs/Olivetheboy_-_Home_Alone.mp3"
    }
];


// Get HTML elements

const audioPlayer = document.getElementById("audio-player");

const playButton = document.getElementById("main-play-btn");

const nextButton = document.getElementById("next-btn");

const previousButton = document.getElementById("prev-btn");

const playerTitle = document.getElementById("player-title");

const playerArtist = document.getElementById("player-artist");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");


// Current song

let currentSong = 0;


function formatTime(seconds) {
    if (!seconds || Number.isNaN(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");

    return `${minutes}:${secs}`;
}


function updateProgress() {
    if (!audioPlayer || !progressBar) return;

    const current = audioPlayer.currentTime || 0;
    const duration = audioPlayer.duration || 0;

    progressBar.value = duration ? (current / duration) * 100 : 0;
    currentTimeEl.textContent = formatTime(current);
    durationEl.textContent = formatTime(duration);
}


// Load song

function loadSong(index) {

    const song = songs[index];

    if (!song || !audioPlayer) return;

    audioPlayer.src = "./" + encodeURI(song.file);
    audioPlayer.load();

    if (progressBar) {
        progressBar.value = 0;
    }

    if (currentTimeEl) {
        currentTimeEl.textContent = "0:00";
    }

    if (durationEl) {
        durationEl.textContent = "0:00";
    }

    playerTitle.textContent = song.title;

    playerArtist.textContent = song.artist;
}


// Play / Pause

function playSong() {

    if (!audioPlayer || !playButton) return;

    const playPromise = audioPlayer.play();

    if (playPromise !== undefined) {
        playPromise
            .then(() => {
                playButton.textContent = "⏸";
            })
            .catch(() => {
                playButton.textContent = "▶";
                console.warn("Audio playback was blocked. Click play again.");
            });
    } else {
        playButton.textContent = "⏸";
    }
}


function pauseSong() {

    if (!audioPlayer || !playButton) return;

    audioPlayer.pause();

    playButton.textContent = "▶";
}


// Main play button

playButton.addEventListener("click", () => {

    if (!audioPlayer.src) {
        loadSong(currentSong);
    }

    if (audioPlayer.paused) {

        playSong();

    } else {

        pauseSong();

    }

});


if (progressBar) {
    progressBar.addEventListener("input", () => {
        if (!audioPlayer.duration) return;

        audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
    });
}


audioPlayer.addEventListener("timeupdate", updateProgress);
audioPlayer.addEventListener("loadedmetadata", updateProgress);


// Next song

nextButton.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

});


// Previous song

previousButton.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();

});


// Automatically play next song

audioPlayer.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong(currentSong);

    playSong();

});


// Load first song

loadSong(currentSong);

// =========================
// TRENDING MUSIC BUTTONS
// =========================

const trendingButtons = document.querySelectorAll(".play-btn");
const latestButtons = document.querySelectorAll(".latest-play");

trendingButtons.forEach(button => {

    button.addEventListener("click", function () {

        const songIndex = Number(this.dataset.song);

        if (Number.isNaN(songIndex)) return;

        currentSong = songIndex;

        loadSong(currentSong);

        playSong();

    });

});

latestButtons.forEach(button => {

    button.addEventListener("click", function () {

        const songIndex = Number(this.dataset.song);

        if (Number.isNaN(songIndex)) return;

        currentSong = songIndex;

        loadSong(currentSong);

        playSong();

    });

});

// =========================
// SEARCH FUNCTION
// =========================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const musicCards = document.querySelectorAll(".music-card");
const latestSongs = document.querySelectorAll(".latest-song");

function searchMusic() {
    const searchText = searchInput.value.toLowerCase().trim();

    // Search Trending Music
    musicCards.forEach(card => {
        const text = card.textContent.toLowerCase();

        if (text.includes(searchText)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });

    // Search Latest Music
    latestSongs.forEach(song => {
        const text = song.textContent.toLowerCase();

        if (text.includes(searchText)) {
            song.style.display = "";
        } else {
            song.style.display = "none";
        }
    });
}

// Search button
searchBtn.addEventListener("click", searchMusic);

// Search while typing
searchInput.addEventListener("input", searchMusic);