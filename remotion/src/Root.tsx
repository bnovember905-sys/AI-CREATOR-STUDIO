import {Composition} from 'remotion';
import {AiCreatorStudio} from './AiCreatorStudio';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="AiCreatorStudio"
      component={AiCreatorStudio}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        title: 'AI Creator Studio',
        subtitle: 'Buat karakter, gambar, video, dan storyboard',
      }}
    />
  );
};
