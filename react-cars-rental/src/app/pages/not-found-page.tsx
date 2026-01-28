import FuzzyText from '@/components/ui/fuzzy-text';

export default function NotFounPage() {
  return (
    <div className='min-w-full h-screen flex flex-col items-center justify-center'>
        <FuzzyText
          fontSize="clamp(6rem, 20vw, 15rem)"
          fontWeight={900}
          fontFamily="inherit"
          color="#a054f1"
          enableHover={true}
          baseIntensity={0.1}
          hoverIntensity={0.8}
          fuzzRange={40}
          glitchMode={true}      // Automatically glitches periodically
          glitchInterval={1500}  // Glitches every 1.5 seconds
          glitchDuration={300}   // Glitch lasts for 0.3 seconds
          gradient={['#7928c8', '#390a61']} // Cool cyberpunk glitch gradient
          className="error-code"
        >
          404
        </FuzzyText>

        {/* The Subtitle */}
        <FuzzyText
          fontSize="clamp(1.5rem, 4vw, 3rem)"
          fontWeight={400}
          color="#cccccc"
          enableHover={true}
          baseIntensity={0.05}
          hoverIntensity={0.3}
          direction="horizontal"
          className="error-message"
        >
          PAGE NOT FOUND
        </FuzzyText>
    </div>
  )
}
