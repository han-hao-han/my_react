import {createContext, ReactNode, useContext, useState} from 'react';

interface LeftDrawerState {
    open: boolean;
    currentWidth: number;
    collapsedWidth: number;
    expandedWidth: number;
}

export interface DrawerContextValue {
    leftDrawer: LeftDrawerState;
    toggleLeftDrawerOpen: () => void;
}

const DrawerContext = createContext<DrawerContextValue | undefined>(undefined);

export function DrawerProvider({children}: { children: ReactNode }) {
    const [leftDrawer, setLeftDrawer] = useState<LeftDrawerState>({
        open: false,
        currentWidth: 70,
        collapsedWidth: 70,
        expandedWidth: 240,
    });

    const toggleLeftDrawerOpen = () => {
        setLeftDrawer(prevState => ({
            ...prevState,
            open: !prevState.open,
            currentWidth: prevState.open ? prevState.collapsedWidth : prevState.expandedWidth,
        }));
    };

    const drawerContextValue: DrawerContextValue = {
        leftDrawer,
        toggleLeftDrawerOpen,
    };

    return (
        <DrawerContext.Provider value={drawerContextValue}>
            {children}
        </DrawerContext.Provider>
    );
}

export const useDrawerContext = (): DrawerContextValue => {
    const context = useContext(DrawerContext);
    if (!context) {
        throw new Error('useDrawerContext must be used within a DrawerProvider');
    }
    return context;
};

export default DrawerContext;
