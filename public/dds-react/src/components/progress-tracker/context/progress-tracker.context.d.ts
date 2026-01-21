import { Localization } from '../../../../core/components/progress-tracker/progress-tracker.types';

export interface DDSProgressTrackerContext {
    localization: Localization;
}
export declare const DDSProgressTrackerContext: import('react').Context<DDSProgressTrackerContext | null>;
export declare const useProgressTrackerContext: () => DDSProgressTrackerContext;
