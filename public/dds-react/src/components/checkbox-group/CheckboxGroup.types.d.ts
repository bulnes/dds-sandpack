import { DDSDefaultAPI } from '../../types/api';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types';
import { Alignment, Size } from '../../../core/components/checkbox/checkbox.types';
import { ReactNode } from 'react';

export interface DDSCheckboxGroupProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
    alignment?: Alignment;
    children: ReactNode;
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    inactive?: boolean;
    legend: ReactNode;
    size?: Size;
    visualIndicator?: boolean;
}
export type DDSCheckboxGroupAPI = DDSDefaultAPI<HTMLFieldSetElement>;
