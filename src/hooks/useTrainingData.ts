import { useMemo, useCallback } from "react";
import { trainingData, Course } from "@/data/trainingData";

/**
 * Optimized hook for accessing training data
 * Memoizes data access to prevent unnecessary recalculations
 */
export const useTrainingData = () => {
  const data = useMemo(() => trainingData, []);

  const getCourseById = useCallback(
    (id: string | undefined): Course | undefined => {
      if (!id) return undefined;
      return data.find((c) => c.id === id);
    },
    [data]
  );

  const getCoursesByCategory = useCallback(
    (category: string, excludeId?: string): Course[] => {
      return data.filter((c) => c.category === category && c.id !== excludeId);
    },
    [data]
  );

  const getFeaturedCourses = useCallback(
    (limit: number = 3): Course[] => {
      return data.slice(0, limit);
    },
    [data]
  );

  const getAllCourses = useCallback((): Course[] => {
    return data;
  }, [data]);

  return {
    data,
    getCourseById,
    getCoursesByCategory,
    getFeaturedCourses,
    getAllCourses,
  };
};

