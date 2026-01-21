import { DDSDefaultAPI } from '../../types/api';
import { DDSIconProps } from '../icon/Icon.types';
import { HTMLAttributes, ReactNode } from 'react';

export interface DDSNotificationProps extends HTMLAttributes<HTMLDivElement> {
    id: string;
    closeIcon?: boolean;
    icon?: DDSIconProps["name"] | DDSIconProps;
    timeStamp?: string;
    header?: ReactNode;
    footer?: ReactNode;
    localization?: Localization;
    onCloseEnd?: (id: string) => void;
}
export interface DDSNotificationAPI extends DDSDefaultAPI<HTMLDivElement> {
    close: () => void;
}
export interface Localization {
    srCloseLabel?: string;
}
