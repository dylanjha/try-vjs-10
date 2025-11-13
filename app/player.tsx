import { Video, VideoProvider } from '@videojs/react';
import MinimalSkin from './minimal-skin';

export default function Player() {
  return (
    <VideoProvider>
      <MinimalSkin>
        <Video
          src="https://stream.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4/highest.mp4"
          poster="https://image.mux.com/lhnU49l1VGi3zrTAZhDm9LUUxSjpaPW9BL4jY25Kwo4/thumbnail.webp"
          playsInline
        />
      </MinimalSkin>
    </VideoProvider>
  );
}
