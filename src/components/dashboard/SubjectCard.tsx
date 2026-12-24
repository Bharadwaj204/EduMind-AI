import React from 'react';
import { BookOpen } from 'lucide-react';
import { Subject } from '../../types';

const review: Record<string, [string, string]> = {
  Mathematics: ['Solve 3x + 6 = 21.', 'Subtract 6 and divide by 3 to get x = 5.'],
  Science: ['What process converts water vapor into liquid water?', 'Condensation. Cooling water vapor forms liquid droplets.'],
  Programming: ['What does [2, 4, 6].map(n => n / 2) return?', 'A new array [1, 2, 3]. Each value is divided by two.'],
  Literature: ['What figure of speech is “the wind whispered”?', 'Personification gives the wind a human action.'],
  History: ['Is a diary written during an event a primary or secondary source?', 'A primary source. It gives a firsthand perspective.'],
  Art: ['What is the difference between a tint and a shade?', 'Mix white into a color for a tint, or black for a shade.'],
};

export function PracticeButton({ subject, compact = false }: { subject: Subject; compact?: boolean }) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const [question, answer] = review[subject.name] ?? [
    'In one sentence, explain your latest topic without using your notes.',
    'Compare your explanation with your notes and identify one example and one missing detail.',
  ];
  return <>
    <button className={compact ? 'text-purple-600 hover:text-purple-700 font-medium' : 'flex-1 rounded-lg bg-purple-600 text-white py-2 px-4 font-medium hover:bg-purple-700'}
      onClick={() => dialog.current?.showModal()}>Continue</button>
    <dialog ref={dialog} aria-label={subject.name + ' practice'} className="rounded-xl p-6 max-w-md w-11/12 text-base text-gray-800 backdrop:bg-black/40"
      onClose={() => dialog.current?.querySelector('details')?.removeAttribute('open')}>
      <h2 className="text-xl font-bold mb-3">{subject.name} practice</h2>
      <p>{question}</p>
      <details className="my-4"><summary className="cursor-pointer text-purple-700 font-medium">Show explanation</summary><p className="mt-2">{answer}</p></details>
      <button className="px-4 py-2 bg-purple-600 text-white rounded-lg" onClick={() => dialog.current?.close()}>Close</button>
    </dialog>
  </>;
}

interface SubjectCardProps {
  subject: Subject;
}

const SubjectCard: React.FC<SubjectCardProps> = ({ subject }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'calculator':
        return '📊';
      case 'flask':
        return '🧪';
      case 'code':
        return '💻';
      case 'book':
        return '📚';
      case 'clock':
        return '🕐';
      case 'palette':
        return '🎨';
      default:
        return '📖';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">{getIcon(subject.icon)}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{subject.name}</h3>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(subject.difficulty)}`}>
              {subject.difficulty}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-medium text-gray-900">{subject.progress}%</div>
          <div className="text-xs text-gray-500">
            {subject.completedLessons}/{subject.totalLessons} lessons
          </div>
        </div>
      </div>
      
      <div className="mb-3">
        <div className="flex justify-between text-xs text-gray-600 mb-1">
          <span>Progress</span>
          <span>{subject.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`h-2 rounded-full transition-all duration-300 ${subject.color}`}
            style={{ width: `${subject.progress}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-1">
          <BookOpen className="w-3 h-3" />
          <span>{subject.totalLessons} lessons</span>
        </div>
        <PracticeButton subject={subject} compact />
      </div>
    </div>
  );
};

export default SubjectCard;
