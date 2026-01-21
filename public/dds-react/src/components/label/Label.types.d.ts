import { Size } from '../../../core/components/label/label.types';
import { ReactNode } from 'react';

export interface DDSLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    children: ReactNode;
    visualIndicator?: boolean;
    size?: Size;
}
