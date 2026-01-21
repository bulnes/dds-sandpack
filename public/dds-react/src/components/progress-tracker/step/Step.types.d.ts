import { Status } from '../../../../core/components/progress-tracker/progress-tracker.types';
import { ReactNode } from 'react';

export interface DDSProgressTrackerStepProps extends React.HTMLAttributes<HTMLLIElement> {
    status?: Status;
    children: ReactNode;
}
