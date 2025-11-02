import {createContext, ReactNode, useContext, useState} from 'react';

interface AppBarContextValue {
    appBarHeight: number;
    setAppBarHeight: (height: number) => void;
}

const AppBarContext = createContext<AppBarContextValue | undefined>(undefined);

export function AppBarProvider({children}: { children: ReactNode }) {
    const [appBarHeight, setAppBarHeight] = useState<number>(64);

    const value: AppBarContextValue = {
        appBarHeight,
        setAppBarHeight,
    };

    return (
        <AppBarContext.Provider value={value}>
            {children}
        </AppBarContext.Provider>
    );
}

export const useAppBarContext = (): AppBarContextValue => {
    const context = useContext(AppBarContext);
    if (!context) {
        throw new Error('useAppBarContext must be used within an AppBarProvider');
    }
    return context;
};

export default AppBarContext;
