import React, { useState, useEffect, useRef } from 'react';
import './index.css';

const MusicPlayer = () => {
  const [songs, setSongs] = useState([
    {
      id: 1,
      title: "Summer Vibes",
      artist: "DJ Sunny",
      duration: "3:45",
      cover: "🎵",
      file: "https://assets.mixkit.co/music/preview/mixkit-tech-house-vibes-130.mp3"
    },
    {
      id: 2,
      title: "Night Drive",
      artist: "Midnight Crew",
      duration: "4:20",
      cover: "🎶",
      file: "https://assets.mixkit.co/music/preview/mixkit-driving-ambition-32.mp3"
    },
    {
      id: 3,
      title: "Chill LoFi",
      artist: "Study Beats",
      duration: "2:55",
      cover: "🎧",
      file: "https://assets.mixkit.co/music/preview/mixkit-hollidays-690.mp3"
    }
  ]);

  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef(null);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setCurrentTime(audio.currentTime);
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentSongIndex]);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget;
    const clickPosition = e.clientX - progressBar.getBoundingClientRect().left;
    const progressWidth = progressBar.clientWidth;
    const newProgress = (clickPosition / progressWidth) * 100;
    
    setProgress(newProgress);
    audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
        src={currentSong.file}
        autoPlay={isPlaying}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      
      <div className="player-header">
        <h1>🎵 Music Player</h1>
      </div>

      <div className="now-playing">
        <div className="album-art">
          <div className="cover">{currentSong.cover}</div>
        </div>
        <div className="song-info">
          <h2 className="song-title">{currentSong.title}</h2>
          <p className="song-artist">{currentSong.artist}</p>
          <p className="song-duration">{currentSong.duration}</p>
        </div>
      </div>

      <div className="progress-container" onClick={handleProgressClick}>
        <div className="progress-bar">
          <div className="progress" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(audioRef.current?.duration)}</span>
        </div>
      </div>

      <div className="controls">
        <button className="control-btn" onClick={handlePrev}>
          ⏮
        </button>
        <button className="play-pause-btn" onClick={togglePlayPause}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button className="control-btn" onClick={handleNext}>
          ⏭
        </button>
      </div>

      <div className="volume-control">
        <span>🔈</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-slider"
        />
        <span>🔊</span>
      </div>

      <div className="playlist">
        <h3>Playlist</h3>
        <div className="songs-list">
          {songs.map((song, index) => (
            <div
              key={song.id}
              className={`song-item ${index === currentSongIndex ? 'active' : ''}`}
              onClick={() => {
                setCurrentSongIndex(index);
                setIsPlaying(true);
              }}
            >
              <span className="song-cover">{song.cover}</span>
              <div className="song-details">
                <span className="song-name">{song.title}</span>
                <span className="song-artist">{song.artist}</span>
              </div>
              <span className="song-duration">{song.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;