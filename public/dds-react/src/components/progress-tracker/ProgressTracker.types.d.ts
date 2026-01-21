import { DDSDefaultAPI } from '../../types/api';
import { Direction as Alignment, Localization, Size } from '../../../core/components/progress-tracker/progress-tracker.types';
import { ReactNode } from 'react';

export interface DDSProgressTrackerProps extends React.HTMLAttributes<HTMLOListElement> {
    alignment?: Alignment;
    size?: Size;
    localization?: Localization;
    children: ReactNode;
}
export type DDSProgressTrackerAPI = DDSDefaultAPI<HTMLOListElement>;
