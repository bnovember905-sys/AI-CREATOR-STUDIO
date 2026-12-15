import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Props = {
  title: string;
  subtitle: string;
};

export const AiCreatorStudio: React.FC<Props> = ({title, subtitle}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config: {damping: 16, stiffness: 90, mass: 0.8},
  });

  const glow = interpolate(frame, [0, 150], [0.35, 0.85], {
    easing: Easing.inOut(Easing.ease),
    extrapolateRight: 'clamp',
  });

  const lineWidth = interpolate(frame, [25, 70], [0, 420], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [45, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 28%, #7c3aed 0%, #312e81 42%, #090914 78%)',
        color: '#ffffff',
        fontFamily: 'Arial, Helvetica, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 90,
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          width: 760,
          height: 760,
          borderRadius: '50%',
          background: 'rgba(236, 72, 153, 0.32)',
          filter: 'blur(90px)',
          opacity: glow,
          top: 260,
        }}
      />
      <div
        style={{
          position: 'relative',
          transform: `translateY(${(1 - entrance) * 90}px) scale(${0.92 + entrance * 0.08})`,
          opacity: entrance,
        }}
      >
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: 10,
            textTransform: 'uppercase',
            color: '#f9a8d4',
            marginBottom: 36,
          }}
        >
          Video Otomatis
        </div>
        <div
          style={{
            fontSize: 118,
            lineHeight: 1.05,
            fontWeight: 900,
            letterSpacing: -3,
          }}
        >
          {title}
        </div>
        <div
          style={{
            width: lineWidth,
            height: 8,
            borderRadius: 999,
            background: 'linear-gradient(90deg, #ec4899, #f59e0b)',
            margin: '52px auto',
          }}
        />
        <div
          style={{
            fontSize: 48,
            lineHeight: 1.35,
            color: '#e0e7ff',
            opacity: subtitleOpacity,
          }}
        >
          {subtitle}
        </div>
      </div>
    </AbsoluteFill>
  );
};
