import React from 'react';

export type DemoContextType = {
  deactivateDemo: () => void;
  isDemoMode: boolean;
  demoModeType: string;
  setDemoModeType: React.Dispatch<React.SetStateAction<string>>;
  setIsDemoMode: React.Dispatch<React.SetStateAction<boolean>>;
  setDemoModeTypeAndIsDemoMode: (type: string) => void;
};

const DemoContext = React.createContext<DemoContextType | undefined>(undefined);

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Other states and functions...

  return (
    <DemoContext.Provider
      value={{
        deactivateDemo: () => {},
        isDemoMode: false,
        demoModeType: 'none',
        setDemoModeType: () => {},
        setIsDemoMode: () => {},
        setDemoModeTypeAndIsDemoMode: () => {},
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemoContext = (): DemoContextType => {
  const context = React.useContext(DemoContext);
  if (!context) {
    throw new Error('useDemoContext must be used within a DemoProvider');
  }
  return context;
};
