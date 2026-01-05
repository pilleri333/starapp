import { render } from '@testing-library/react-native';
import React from 'react';
import { BalanceCard } from '../BalanceCard';
import { HistoryItem } from '../HistoryItem';

describe('Star Balance Components', () => {
    describe('HistoryItem', () => {
        it('renders positive amount correctly', () => {
            const { getByText } = render(
                <HistoryItem
                    title="Weekly Goal"
                    date="28.04.2024"
                    amount={500}
                />
            );
            expect(getByText('Weekly Goal')).toBeTruthy();
            expect(getByText('+500')).toBeTruthy();
        });

        it('renders negative amount correctly', () => {
            const { getByText } = render(
                <HistoryItem
                    title="Smoothie"
                    date="12.05.2024"
                    amount={-150}
                />
            );
            expect(getByText('Smoothie')).toBeTruthy();
            expect(getByText('-150')).toBeTruthy();
        });
    });

    describe('BalanceCard', () => {
        it('renders balance correctly', () => {
            const { getByText } = render(
                <BalanceCard balance={1250} />
            );
            expect(getByText('1,250')).toBeTruthy();
            expect(getByText('KÄYTETTÄVISSÄ')).toBeTruthy();
        });
    });
});
