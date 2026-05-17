document.getElementById("colorPickerBG").addEventListener("input", function() {
    // "this" refers to color input element that fired the event
    // ".value" gives the hex color
    document.body.style.backgroundColor = this.value;
})

document.getElementById("colorPickerTxt").addEventListener("input", function() {
    document.body.style.color = this.value;
})

// Grab all radio buttons which were labeled w name = songChoice (returns a NodeList, like an array of elements)
const songRadios = document.querySelectorAll('input[name="songChoice"]');

// Grab the audio element and its inner <source> tag
const audioPlayer = document.getElementById("audioPlayer");
const audioSource = document.getElementById("audioSource");

// Listen for changes on radio buttons in the group
songRadios.forEach(function(radio) {
    radio.addEventListener("change", function() {
        if (this.value === "none") {
            // User picked "No music" — pause playback
            audioPlayer.pause();
        } else {
            // Set the audio source to the chosen file path
            // (e.g. "audio/song1.mp4") and start playing
            audioSource.src = this.value;

            // .load() tells the browser to fetch the new source
            audioPlayer.load();
            // .play() starts playback automatically once ready
            audioPlayer.play();
        }
    });
});
