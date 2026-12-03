import { create } from 'zustand'
import { api } from '../lib/axios';

interface Course {
  id: number;
  modules: Array<{
    id: number;
    title: string;
    lessons: Array<{
      id: string;
      title: string;
      duration: string;
      isWatched?: boolean;
    }>;
  }>
}

export interface PlayerState {
  course: Course | null;
  currentModuleIndex: number;
  currentLessonIndex: number;
  isLoading: boolean;

  play: (moduleAndLessonIndex: [number, number]) => void;
  markAsWatched: (lessonId: string) => Promise<void>;
  unMarkAsWatched: (lessonId: string) => Promise<void>;
  next: () => void;
  load: () => Promise<void>;
}

export const useStore = create<PlayerState>((set, get) => {
  return {
    course: null,
    currentModuleIndex: 0,
    currentLessonIndex: 0,
    isLoading: true,

    markAsWatched: async (lessonId) => {
      const course = get().course;

      if (!course) {
        return;
      }

      const modules = course.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, isWatched: true } : lesson,
        ),
      }));

      const response = await api.patch(`/courses/${course.id}`, { modules });

      set({ course: response.data });
    },

     unMarkAsWatched: async (lessonId: string) => {
      const course = get().course;

      if (!course) {
        return;
      }

      const modules = course.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) =>
          lesson.id === lessonId ? { ...lesson, isWatched: false } : lesson,
        ),
      }));

      const response = await api.patch(`/courses/${course.id}`, { modules });

      set({ course: response.data });
    },

    load: async () => {
      set({ isLoading: true })

      const response = await api.get('/courses/1')

      set({
        course: response.data,
        isLoading: false,
      })
    },

    play: (moduleAndLessonIndex: [number, number]) => {
      const [moduleIndex, lessonIndex] = moduleAndLessonIndex
      set({
        currentModuleIndex: moduleIndex,
        currentLessonIndex: lessonIndex
      })
    },
    next: () => {
      const { currentLessonIndex, currentModuleIndex, course } = get()
      const nextLessonIndex = currentLessonIndex + 1;
      const nextLesson = course?.modules[currentModuleIndex]
        .lessons[nextLessonIndex];
      const currentLesson = course?.modules[currentModuleIndex]
        .lessons[currentLessonIndex];
      if (nextLesson) {
        set({ currentLessonIndex: nextLessonIndex })
        get().markAsWatched(currentLesson!.id)
      } else {
        const nextModuleIndex = currentModuleIndex + 1;
        const nextModule = course?.modules[nextModuleIndex];

        if (nextModule) {
          set({
            currentModuleIndex: nextModuleIndex,
            currentLessonIndex: 0
          })
        }
      }
    },
  }
})

export const useCurrentLesson = () => {
  return useStore((state) => {
    const { currentModuleIndex, currentLessonIndex } = state;
    const currentModule = state.course?.modules[currentModuleIndex];
    const currentLesson = currentModule?.lessons[currentLessonIndex];
    return { currentModule, currentLesson };
  });
}