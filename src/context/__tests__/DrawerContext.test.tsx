import {fireEvent, render, screen} from '@testing-library/react';
import {DrawerProvider, useDrawerContext} from '../DrawerContext';

const DrawerConsumer = () => {
    const {leftDrawer, toggleLeftDrawerOpen} = useDrawerContext();
    return (
        <>
            <span data-testid="drawer-state">{leftDrawer.open ? 'open' : 'closed'}</span>
            <button type="button" onClick={toggleLeftDrawerOpen}>toggle drawer</button>
        </>
    );
};

describe('DrawerContext', () => {
    it('toggles the open state', () => {
        render(
            <DrawerProvider>
                <DrawerConsumer/>
            </DrawerProvider>,
        );

        const state = screen.getByTestId('drawer-state');
        expect(state).toHaveTextContent('closed');

        fireEvent.click(screen.getByRole('button', {name: /toggle drawer/i}));
        expect(state).toHaveTextContent('open');
    });
});
