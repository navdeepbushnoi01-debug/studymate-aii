import { ListChecks } from 'lucide-react';

interface KeyPointsProps {
  points: string[];
}

export default function KeyPoints({ points }: KeyPointsProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <ListChecks className="w-5 h-5 text-natural-olive" />
        <h2 className="text-3xl font-serif text-natural-ink">Key Insights</h2>
      </div>
      <ul className="space-y-5">
        {points.map((point, i) => (
          <li key={i} className="flex gap-4 group">
            <span className="w-6 h-6 shrink-0 bg-natural-olive/10 text-natural-olive rounded-full flex items-center justify-center text-xs font-bold transition-transform group-hover:scale-110">
              {i + 1}
            </span>
            <p className="text-sm leading-relaxed text-natural-muted">{point}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
