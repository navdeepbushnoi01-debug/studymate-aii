import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { Flashcard as FlashcardType } from '../types';

interface FlashcardProps {
  card: FlashcardType;
  index: number;
}

export default function Flashcard({ card, index }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="perspective-1000 w-full h-48 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div
        className="relative w-full h-full preserve-3d transition-all duration-500"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {/* Front */}
        <div className={cn(
          "absolute w-full h-full backface-hidden rounded-2xl p-6 flex flex-col justify-between border border-natural-olive/10 bg-white/50 shadow-sm transition-all",
          "hover:bg-natural-olive/10 group-hover:shadow-md"
        )}>
          <p className="text-[10px] uppercase font-bold text-natural-olive opacity-60 tracking-widest">
            Question 0{index + 1}
          </p>
          <p className="text-sm font-medium text-natural-ink">{card.question}</p>
          <p className="pt-2 text-[9px] text-natural-olive italic border-t border-natural-olive/10 opacity-50">Tap to reveal</p>
        </div>

        {/* Back */}
        <div className={cn(
          "absolute w-full h-full backface-hidden rounded-2xl p-6 flex flex-col justify-between border border-natural-olive/10 bg-white shadow-sm",
          "[transform:rotateY(180deg)]"
        )}>
          <p className="text-[10px] uppercase font-bold text-natural-olive opacity-60 tracking-widest">
            Answer
          </p>
          <p className="text-sm font-medium text-natural-ink">{card.answer}</p>
          <div className="pt-2 border-t border-natural-olive/20">
            <p className="text-[10px] text-natural-olive italic">Correctly Answered</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
