// oop - abstraction

// idea
// implemenation পরে করবো । কিন্তু আইডিয়া আগে আসবে ।

/*
দুইভাবেই করা যায় 
1. interface
2. abstract class 
*/

interface MediaPlayer {
  Play(): void;
  pause(): void;
  stop(): void;
}

class MusicPlayer implements MediaPlayer {
  Play() {
    console.log("Music Playing .......");
  }
  pause() {
    console.log("Music paused .");
  }
  stop() {
    console.log("Music Stop .");
  }
}

const myPlayer = new MusicPlayer();
myPlayer.Play();
myPlayer.pause();

abstract class NewMediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}

class NewMusicPlayer extends NewMediaPlayer {
  play() {
    console.log("Playing Music ....");
  }
  pause() {
    console.log("Music Paused .");
  }
  stop() {
    console.log("Music Stop .");
  }
}

const myNewPlayer = new NewMusicPlayer()
myNewPlayer.play()