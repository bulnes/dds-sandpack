import { HTMLAttributes } from 'react';

export interface DDSNotificationWrapperProps extends HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    localization?: Localization;
}
export interface Localization {
    srNotificationsLabel?: string;
}
