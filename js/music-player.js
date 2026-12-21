
/* =====================================
   MIRABELLE - LOCAL MUSIC PLAYER
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const music = document.getElementById("background-music");
    const playBtn = document.getElementById("music-toggle");
    const muteBtn = document.getElementById("music-mute");
    const musicTitle = document.getElementById("music-title");
    const volumeSlider = document.getElementById("music-volume");

// Initial volume: 70%
music.volume = 0.7;

// Volume control
volumeSlider.addEventListener("input", function () {

    music.volume = Number(this.value) / 100;

    // Automatically unmute when increasing volume
    if (music.volume > 0 && music.muted) {
        music.muted = false;
        isMuted = false;
        muteBtn.textContent = "🔊";
    }

    // Update slider gradient
    const value = this.value;

    this.style.background = `
        linear-gradient(
            to right,
            #e88fba 0%,
            #e88fba ${value}%,
            #f5cfe1 ${value}%,
            #f5cfe1 100%
        )
    `;

    if (music.volume === 0) {
        music.muted = true;
        isMuted = true;
        muteBtn.textContent = "🔇";
    }
});

    if (!music || !playBtn || !muteBtn || !musicTitle) {
        console.error("Mirabelle Music: Missing HTML elements!");
        return;
    }

    // PLAY / PAUSE
    playBtn.addEventListener("click", async function () {

        if (music.paused) {

            try {
                await music.play();

                playBtn.textContent = "Ⅱ";
                playBtn.setAttribute("aria-label", "Pause music");
                musicTitle.textContent = "A little happiness ♡";

            } catch (error) {
                console.error("Music playback error:", error);
                musicTitle.textContent = "Cannot play music ♡";
            }

        } else {

            music.pause();

            playBtn.textContent = "▶";
            playBtn.setAttribute("aria-label", "Play music");
            musicTitle.textContent = "Paused ♡";
        }
    });

    // MUTE / UNMUTE
    muteBtn.addEventListener("click", function () {

        music.muted = !music.muted;

        muteBtn.textContent = music.muted ? "🔇" : "🔊";

        muteBtn.setAttribute(
            "aria-label",
            music.muted ? "Unmute music" : "Mute music"
        );
    });

    // Handle audio events
    music.addEventListener("play", function () {
        playBtn.textContent = "Ⅱ";
    });

    music.addEventListener("pause", function () {
        playBtn.textContent = "▶";
    });

    // Error handling
    music.addEventListener("error", function () {
        musicTitle.textContent = "Music unavailable ♡";
        console.error("Cannot load:", music.src);
    });

});
