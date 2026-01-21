import { DDSDefaultAPI } from '../../types/api';
import { HorizontalAlignment, Size } from '../../../core/components/switch/switch.types.ts';
import { InputHTMLAttributes, ReactNode } from 'react';

export interface DDSSwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
    checked?: boolean;
    displayControlValues?: boolean;
    horizontalAlignment?: HorizontalAlignment;
    inactive?: boolean;
    label?: ReactNode;
    localization?: Localization;
    size?: Size;
}
export interface DDSSwitchAPI extends DDSDefaultAPI<HTMLInputElement> {
    switch: HTMLInputElement | null;
}
export interface Localization {
    controlLabelOff: ReactNode;
    controlLabelOn: ReactNode;
}
