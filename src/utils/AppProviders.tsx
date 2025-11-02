import {ReactNode} from 'react';
import {DrawerProvider} from "../context/DrawerContext.tsx";
import {AppBarProvider} from "../context/AppBarContext.tsx";


const AppProviders = ({children}: { children: ReactNode }) => {
    return (
        <AppBarProvider>
            <DrawerProvider>
                {children}
            </DrawerProvider>
        </AppBarProvider>
    );
};

export default AppProviders;
