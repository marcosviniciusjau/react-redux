import { Check, PlayCircle } from "lucide-react";
import { useStore } from "../zustand-store";
interface LessonProps {
  title: string;
  lessonId: string;
  duration: string;
  isCurrent?: boolean;
  onPlay: () => void;
}

export function Lesson({
  title,
  lessonId,
  duration,
  onPlay,
  isCurrent = false,
}: LessonProps) {
  const markAsWatched = useStore((store) => store.markAsWatched);
  const unMarkAsWatched = useStore((store) => store.unMarkAsWatched);
  const isWatched = useStore((store) => {
    const course = store.course;
    if (!course) {
      return false;
    }
    const lesson = course.modules
      .flatMap((module) => module.lessons)
      .find((lesson) => lesson.id === lessonId);
    return lesson?.isWatched ?? false;
  });

  return (
    <button
      onClick={onPlay}
      data-watched={isWatched}
      data-current={isCurrent}
      className={
        "flex items-center gap-3 text-sm data-[watched=true]:text-emerald-400 data-[current=true]:font-medium bold enable:hover:text-zinc-100"
      }
    >
      {isWatched ? (
        <PlayCircle
          data-watched={isWatched}
          onClick={() => unMarkAsWatched(lessonId)}
          className="w-4 h-4 data-[watched=true]:text-emerald-400 font-medium bold enable:hover:text-zinc-100"
        />
      ) : (
        <Check
          className="w-4 h-4 data-[watched=true]:text-emerald-400 enable:hover:text-zinc-100"
          onClick={() => markAsWatched(lessonId)}
        />
      )}
      <span>{title}</span>
      <span
        data-watched={isWatched}
        className="ml-auto font-mono text-xs text-zinc-500"
      >
        {duration}
      </span>
    </button>
  );
}
