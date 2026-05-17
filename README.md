# Customizable Site

A simple webpage that lets you customize the background color, text color, and background music.

## How to Use

1. Open `index.html` in a browser (or serve it with Live Server / `python -m http.server 8000`)
2. Use the color pickers to change the background and text colors
3. Pick a song from the radio buttons to play background music

## Adding Your Own Music

The `.gitignore` excludes audio files to avoid copyright issues. To add music:

1. Create a folder called `audio` in this project
2. Place your MP4 files in it with these exact names:
   - `audio/song1.mp4`
   - `audio/song2.mp4`
   - `audio/song3.mp4`
   - `audio/song4.mp4`
   - `audio/song5.mp4`
3. Refresh the page — your songs will appear as options

Supported formats: MP3, MP4, WAV, OGG, FLAC, AAC, WMA, M4A