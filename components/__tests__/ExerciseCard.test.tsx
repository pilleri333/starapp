import { render } from '@testing-library/react-native';
import React from 'react';
import { ExerciseCard } from '../ExerciseCard';

describe('ExerciseCard', () => {
    it('renders correctly with given props', () => {
        const { getByText, getByLabelText } = render(
            <ExerciseCard
                title="Test Exercise"
                tag="Test Tag"
                icon="directions-walk"
                requirement="30 min"
                stars={5}
            />
        );

        expect(getByText('Test Exercise')).toBeTruthy();
        expect(getByText('Test Tag')).toBeTruthy();
        expect(getByText('30 min')).toBeTruthy();
        expect(getByText('5')).toBeTruthy();

        // Accessibility check
        expect(getByLabelText('Test Exercise harjoitus. Vaatimus: 30 min. Palkinto: 5 tähti.')).toBeTruthy();
    });
});
