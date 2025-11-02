import {createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {ThemeProvider as MuiThemeProvider} from '@mui/material/styles';
import {darkTheme, lightTheme} from '../themes/Theme.tsx';

export type ThemeMode = 'light' | 'dark';

export interface ThemeContextValue {
    mode: ThemeMode;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const getSystemPreferredTheme = (): ThemeMode => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
};

export const ThemeProvider = ({children}: { children: ReactNode }) => {
    const [mode, setMode] = useState<ThemeMode>(getSystemPreferredTheme());

    useEffect(() => {
        if (typeof window === 'undefined' || !window.matchMedia) {
            return;
        }
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
            setMode(mediaQuery.matches ? 'dark' : 'light');
        };

        mediaQuery.addEventListener('change', handleChange);

        return () => {
            mediaQuery.removeEventListener('change', handleChange);
        };
    }, []);

    const toggleTheme = useCallback(() => {
        setMode(prevMode => (prevMode === 'light' ? 'dark' : 'light'));
    }, []);

    const theme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode]);

    const value: ThemeContextValue = useMemo(
        () => ({
            mode,
            toggleTheme,
        }),
        [mode, toggleTheme],
    );

    return (
        <ThemeContext.Provider value={value}>
            <MuiThemeProvider theme={theme}>
                {children}
            </MuiThemeProvider>
        </ThemeContext.Provider>
    );
};

export const useTheme = (): ThemeContextValue => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export default ThemeContext;
