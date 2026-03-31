import { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export function useProgress() {
  return useContext(ProgressContext);
}

export function ProgressProvider({ children }) {
  const [stars, setStars] = useState(() => {
    const saved = localStorage.getItem('edu_stars');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [completedModules, setCompletedModules] = useState(() => {
    const saved = localStorage.getItem('edu_completed_modules');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('edu_stars', stars.toString());
  }, [stars]);

  useEffect(() => {
    localStorage.setItem('edu_completed_modules', JSON.stringify(completedModules));
  }, [completedModules]);

  const addStars = (amount) => {
    setStars(prev => prev + amount);
  };

  const markModuleComplete = (moduleId) => {
    setCompletedModules(prev => ({ ...prev, [moduleId]: true }));
  };

  const isModuleComplete = (moduleId) => {
    return !!completedModules[moduleId];
  };

  // Calculate dynamic performance rate (Max out at 100%)
  const maxPossibleStars = 31 * 50; // 31 subjects * 50 stars each
  const performanceRate = Math.min(Math.max(Math.floor((stars / maxPossibleStars) * 100), 0), 100);

  const totalCoursesCompleted = Object.keys(completedModules).length;

  const value = {
    stars,
    addStars,
    completedModules,
    markModuleComplete,
    isModuleComplete,
    performanceRate,
    totalCoursesCompleted
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}
