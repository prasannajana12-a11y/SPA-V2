import React, { useState } from 'react';
import EmotionButton from './components/EmotionButton';
import EmotionPage, { Emotion } from './components/EmotionPage';

const EMOTIONS: Emotion[] = [
  {
    label: 'HAPPY',
    emoji: '😊',
    description: 'The smile emoji typically represents joy, happiness, and warmth. It is often used to convey positive feelings, such as love and gratitude, and can express excitement or friendliness in conversations. ',
  },
  {
    label: 'SAD',
    emoji: '😢',
    description: 'The sad emoji typically represents feelings of sorrow, disappointment, or grief. The Crying Face emoji depicts a yellow face with a downturned mouth and a single tear, symbolizing sadness or heartache.',
  },
  {
    label: 'JUST FINE',
    emoji: '😐',
    description: 'Expressionless Face used to indicate neutrality or seriousness, often signaling a stronger sense of being “fine” but with no particular excitement.',
  },
  {
    label: 'BROKEN',
    emoji: '💔',
    description: 'The broken heart emoji symbolizes emotional pain, heartbreak, or the end of a relationship. It is commonly used to express feelings of sorrow, grief, or disappointment, particularly in the context of love or personal loss.',
  },
  {
    label: 'SLEEPY',
    emoji: '😴',
    description: 'The sleepy face emoji shows a yellow face with closed eyes, a slightly open mouth, and a blue droplet above its cheek, resembling drool. Its commonly used to express extreme tiredness, exhaustion, or sleepiness.',
  },
  {
    label: 'ANGRY',
    emoji: '😠',
    description: 'The angry emoji typically represents anger, frustration, and annoyance. It is depicted as a yellow face with a frowning mouth and scrunched eyebrows, conveying varying degrees of anger, from irritation to outrage.',
  },
  {
    label: 'IN LOVE',
    emoji: '😍',
    description: 'The emoji, often referred to as "Heart Eyes" or "Smiling Face with Heart-Eyes," captures the essence of admiration and infatuation. Its perfect for expressing your love for someone or something, whether its a person, an adorable pet, or even a mouthwatering meal.',
  },
  {
    label: 'SURPRISED',
    emoji: '😮',
    description: 'The astonished face emoji depicts a face with wide-open eyes, high arched eyebrows and a gaping mouth, signifying a high level of shock or surprise. It is often used to express amazement, disbelief, or being taken aback by something unexpected.',
  },
];


const App: React.FC = () => {
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion | null>(null);

  const handleEmotionClick = (emotionLabel: string) => {
    const emotion = EMOTIONS.find(e => e.label === emotionLabel);
    if(emotion) {
      setSelectedEmotion(emotion);
    }
  };

  const handleBack = () => {
    setSelectedEmotion(null);
  };

  if (selectedEmotion) {
    return <EmotionPage emotion={selectedEmotion} onBack={handleBack} />;
  }

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center p-4 font-sans text-center">
      <header className="w-full max-w-4xl pt-16">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
          Single Page Application
        </h1>
        <p className="text-gray-400 text-lg mb-16">
          Click an emotion to learn more about it!
        </p>
      </header>

      <main className="flex-grow flex flex-col items-center justify-center w-full max-w-4xl">
        <div className="flex flex-wrap justify-center items-center gap-4 min-h-[100px]">
          {EMOTIONS.map((emotion) => (
            <EmotionButton
              key={emotion.label}
              emotion={emotion.label}
              onClick={handleEmotionClick}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;