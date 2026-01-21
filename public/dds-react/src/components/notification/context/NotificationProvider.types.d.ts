import { ReactNode } from 'react';

export interface DDSNotificationProviderProps {
    children?: ReactNode;
    localization?: Localization;
}
export interface Localization {
    srNotificationsLabel?: string;
}
