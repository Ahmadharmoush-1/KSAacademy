import React, { createContext, useContext, useState, useEffect } from 'react';

interface StudentsContextType {
  activeStudents: number;
  incrementStudents: () => void;
}

const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

export const StudentsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeStudents, setActiveStudents] = useState<number>(() => {
    const saved = localStorage.getItem('academy-active-students');
    return saved ? parseInt(saved) : 487; // Starting with a realistic number
  });

  useEffect(() => {
    localStorage.setItem('academy-active-students', activeStudents.toString());
  }, [activeStudents]);

  const incrementStudents = () => {
    setActiveStudents(prev => prev + 1);
  };

  return (
    <StudentsContext.Provider value={{ activeStudents, incrementStudents }}>
      {children}
    </StudentsContext.Provider>
  );
};

export const useStudents = () => {
  const context = useContext(StudentsContext);
  if (context === undefined) {
    throw new Error('useStudents must be used within a StudentsProvider');
  }
  return context;
};