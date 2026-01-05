import { render } from '@testing-library/react-native';
import React from 'react';
import { WorkoutCard } from '../WorkoutCard';

describe('WorkoutCard', () => {
    it('renders correctly and has accessibility label', () => {
        const { getByText, getByLabelText } = render(
            <WorkoutCard
                title="Morning Jog"
                date="Today"
                duration="45 mins"
                stars={50}
            />
        );

        expect(getByText('Morning Jog')).toBeTruthy();
        expect(getByText('Today • 45 mins')).toBeTruthy();
        expect(getByText('+50 stars')).toBeTruthy();

        // Accessibility check
        expect(getByLabelText('Morning Jog, Today, 45 mins, plus 50 stars')).toBeTruthy();
    });
});
