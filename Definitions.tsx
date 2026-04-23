import { Definition } from '../types';
import { BookMarked } from 'lucide-react';

interface DefinitionsProps {
  definitions: Definition[];
}

export default function Definitions({ definitions }: DefinitionsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <BookMarked className="w-5 h-5 text-natural-olive" />
        <h2 className="text-2xl font-serif text-natural-ink">Essential Vocabulary</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-[32px] p-8 shadow-sm border border-natural-olive/5">
        {definitions.map((item, i) => (
          <div key={i} className="space-y-1 text-center border-r border-natural-olive/10 pr-4 last:border-0 md:border-r md:pr-4 last:md:border-0 max-sm:border-r-0 max-sm:border-b max-sm:pb-4 max-sm:pr-0">
            <span className="text-[10px] uppercase font-bold tracking-widest text-natural-olive/60">
              Term 0{i + 1}
            </span>
            <h3 className="font-serif italic text-lg text-neutral-800 leading-tight">
              {item.term}
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              {item.definition}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
