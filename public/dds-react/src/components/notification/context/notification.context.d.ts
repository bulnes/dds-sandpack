import { DDSNotificationProps } from '../Notification.types';

export interface DDSNotificationContextProps {
    addNotification: (notificaton: DDSNotificationProps) => void;
    removeNotification: (id: string) => void;
    removeAll: () => void;
}
export declare const DDSNotificationContext: import('react').Context<DDSNotificationContextProps | null>;
export declare const useNotification: () => DDSNotificationContextProps;
