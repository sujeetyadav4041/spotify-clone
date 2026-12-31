console.log("Welcome to Spotify");

let songIndex = 0;
const audioElement = new Audio();
const masterPlay = document.getElementById('masterPlay');
const myProgressBar = document.getElementById('myProgressBar');
const gif = document.getElementById('gif');
const masterSongName = document.getElementById('masterSongName');
const songItems = Array.from(document.getElementsByClassName('songItem'));

const songs = [
    { songName: "Mohabbat se", filePath: "songs/1.mp3", coverPath: "covers/1.jpg" },
    { songName: "Hum Tere Diwane h", filePath: "songs/2.mp3", coverPath: "covers/2.jpg" },
    { songName: "Ghoonghat Ki Adh Se", filePath: "songs/3.mp3", coverPath: "covers/3.jpg" },
    { songName: "odhani odh k nachu", filePath: "songs/4.mp3", coverPath: "covers/4.jpg" },
    { songName: "Jeena Sirf mere liye", filePath: "songs/5.mp3", coverPath: "covers/5.jpg" },
    { songName: "Rabba - Salam-e-Ishq", filePath: "songs/6.mp3", coverPath: "covers/6.jpg" },
    { songName: "Sakhiyaan - Salam-e-Ishq", filePath: "songs/7.mp3", coverPath: "covers/7.jpg" },
    { songName: "Bhula Dena - Salam-e-Ishq", filePath: "songs/8.mp3", coverPath: "covers/8.jpg" },
    { songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "songs/9.mp3", coverPath: "covers/9.jpg" },
    { songName: "Na Jaana - Salam-e-Ishq", filePath: "songs/10.mp3", coverPath: "covers/10.jpg" }
];

songItems.forEach((item, index) => {
    if (!songs[index]) {
        item.hidden = true;
        return;
    }
    item.querySelector('img').src = songs[index].coverPath;
    item.querySelector('.songName').textContent = songs[index].songName;
});

function setPlayingState(isPlaying) {
    masterPlay.classList.toggle('fa-circle-play', !isPlaying);
    masterPlay.classList.toggle('fa-circle-pause', isPlaying);
    gif.style.opacity = isPlaying ? 1 : 0;
}

function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

// Read each track's real length from its audio file and show it in the list.
songItems.forEach((item, index) => {
    if (!songs[index]) return;

    const track = new Audio();
    track.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(track.duration)) {
            item.querySelector('.timestamp').firstChild.nodeValue = `${formatDuration(track.duration)} `;
        }
    });
    track.src = songs[index].filePath;
    track.load();
});

async function playCurrentSong() {
    const song = songs[songIndex];
    audioElement.src = song.filePath;
    audioElement.load();
    masterSongName.textContent = song.songName;
    await audioElement.play();
    setPlayingState(true);
    songItems.forEach((item, index) => {
        const icon = item.querySelector('.songItemPlay');
        icon.classList.toggle('fa-circle-pause', index === songIndex);
        icon.classList.toggle('fa-circle-play', index !== songIndex);
    });
}

masterPlay.addEventListener('click', () => {
    if (audioElement.paused) {
        playCurrentSong().catch(error => console.error('Could not play song:', error));
    } else {
        audioElement.pause();
        setPlayingState(false);
    }
});

audioElement.addEventListener('ended', () => {
    setPlayingState(false);
    songItems[songIndex].querySelector('.songItemPlay').classList.replace('fa-circle-pause', 'fa-circle-play');
});

audioElement.addEventListener('timeupdate', () => {
    if (Number.isFinite(audioElement.duration) && audioElement.duration > 0) {
        myProgressBar.value = (audioElement.currentTime / audioElement.duration) * 100;
    }
});

myProgressBar.addEventListener('input', () => {
    if (Number.isFinite(audioElement.duration) && audioElement.duration > 0) {
        audioElement.currentTime = (myProgressBar.value / 100) * audioElement.duration;
    }
});

songItems.forEach((item, index) => {
    item.querySelector('.songItemPlay').addEventListener('click', () => {
        songIndex = index;
        playCurrentSong().catch(error => console.error('Could not play song:', error));
    });
});

document.getElementById('next').addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    playCurrentSong().catch(error => console.error('Could not play song:', error));
});

document.getElementById('previous').addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    playCurrentSong().catch(error => console.error('Could not play song:', error));
});
