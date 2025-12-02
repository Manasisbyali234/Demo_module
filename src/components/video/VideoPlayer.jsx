import ReactPlayer from 'react-player';
import { useState } from 'react';

export default function VideoPlayer({ videoUrl, videoType = 'youtube', title }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const getPlayerUrl = () => {
    if (videoType === 'youtube') {
      return videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')
        ? videoUrl
        : `https://www.youtube.com/watch?v=${videoUrl}`;
    }
    if (videoType === 'vimeo') {
      return videoUrl.includes('vimeo.com')
        ? videoUrl
        : `https://vimeo.com/${videoUrl}`;
    }
    return videoUrl;
  };

  return (
    <div className="w-full bg-black rounded-lg overflow-hidden">
      <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
          <ReactPlayer
            url={getPlayerUrl()}
            playing={isPlaying}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            controls
            width="100%"
            height="100%"
            config={{
              youtube: {
                playerVars: { showinfo: 1 },
              },
              vimeo: {
                playerOptions: { title: true, byline: true, portrait: true },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
