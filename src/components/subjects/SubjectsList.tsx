import React from 'react';
import { BookOpen, TrendingUp, Clock } from 'lucide-react';
import { Subject } from '../../types';

import { PracticeButton } from '../dashboard/SubjectCard';

interface SubjectsListProps {
  subjects: Subject[];
}

const SubjectsList: React.FC<SubjectsListProps> = ({ subjects }) => {
  const [details, setDetails] = React.useState('');
  const [action, setAction] = React.useState('');
  const [extra, setExtra] = React.useState<Subject[]>([]);
  const [notice, setNotice] = React.useState('');
  const all = [...subjects, ...extra];
  const completed = all.reduce((sum, s) => sum + s.completedLessons, 0);
  const total = all.reduce((sum, s) => sum + s.totalLessons, 0);
  const toggle = (name: string) => {
    setNotice('');
    setAction(action === name ? '' : name);
  };
  const add = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get('subject') ?? '').trim();
    if (!name || all.some(s => s.name.toLowerCase() === name.toLowerCase())) {
      setNotice('Enter a new subject name.');
      return;
    }
    setExtra([...extra, {id: 'custom-' + extra.length, name, icon: 'book', progress: 0,
      totalLessons: 1, completedLessons: 0, difficulty: 'beginner', color: 'bg-purple-500'}]);
    setNotice(name + ' added to this view.');
    event.currentTarget.reset();
  };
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
    <div className="p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-6 text-white mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Your Learning Subjects 📚</h1>
            <p className="text-purple-100">
              Track your progress across all subjects and continue where you left off
            </p>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {all.map((subject) => (
          <div key={subject.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            {/* Subject Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <span className="text-3xl">{getIcon(subject.icon)}</span>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{subject.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${getDifficultyColor(subject.difficulty)}`}>
                    {subject.difficulty}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-gray-900">{subject.progress}%</div>
                <div className="text-xs text-gray-500">Complete</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progress</span>
                <span>{subject.completedLessons}/{subject.totalLessons} lessons</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-300 ${subject.color}`}
                  style={{ width: `${subject.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Lessons</span>
                </div>
                <div className="text-lg font-semibold text-gray-900 mt-1">
                  {subject.totalLessons}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Remaining</span>
                </div>
                <div className="text-lg font-semibold text-gray-900 mt-1">
                  {subject.totalLessons - subject.completedLessons}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-2">
              <PracticeButton subject={subject} />
              <button aria-expanded={details === subject.id} onClick={() => setDetails(details === subject.id ? '' : subject.id)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-all">
                Details
              </button>
            </div>
            {details === subject.id && <p className="mt-3 text-sm text-gray-700">
              {subject.name} · {subject.completedLessons} of {subject.totalLessons} lessons completed.
              {' '}{subject.totalLessons - subject.completedLessons} remaining. Choose Continue for a practice question.
            </p>}
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onClick={() => toggle('add')} className="flex items-center space-x-2 p-4 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:from-green-600 hover:to-teal-600 transition-all">
            <BookOpen className="w-5 h-5" />
            <span>Add New Subject</span>
          </button>
          <button onClick={() => toggle('schedule')} className="flex items-center space-x-2 p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all">
            <Clock className="w-5 h-5" />
            <span>Study Schedule</span>
          </button>
          <button onClick={() => toggle('stats')} className="flex items-center space-x-2 p-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all">
            <TrendingUp className="w-5 h-5" />
            <span>View Analytics</span>
          </button>
        </div>
        {action === 'add' && <form onSubmit={add} className="mt-4 space-y-2">
          <p>Try a new subject with one self-review exercise. It resets when you leave this view.</p>
          <input name="subject" aria-label="Subject name" maxLength={48} required className="border rounded-lg p-2 mr-2 max-w-full" placeholder="Subject name" />
          <button className="rounded-lg p-2 bg-purple-600 text-white">Add subject</button>
          <p role="status">{notice}</p>
        </form>}
        {action === 'schedule' && <section className="mt-4"><h4 className="font-bold">Suggested study schedule</h4>
          {all.filter(s => s.completedLessons < s.totalLessons).map((s, i) => <p key={s.id}>Day {i+1} · {s.name} · Lesson {s.completedLessons+1} · 20 minutes</p>)}
        </section>}
        {action === 'stats' && <p className="mt-4" role="status">{completed} of {total} lessons completed across {all.length} subjects ({total ? Math.round(100 * completed / total) : 0}%).</p>}
      </div>
    </div>
  );
};

export default SubjectsList;
