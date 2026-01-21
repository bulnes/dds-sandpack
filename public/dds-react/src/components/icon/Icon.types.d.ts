import { DDSDefaultAPI } from '../../types/api';
import { PropsWithChildren } from 'react';
import { Name, Type } from '../../../core/components/icon/icon.types.ts';

export interface DDSIconProps extends PropsWithChildren, React.BaseHTMLAttributes<HTMLOrSVGElement> {
    name: Name;
    type?: Type;
}
export interface DDSIconAPI extends DDSDefaultAPI<HTMLSpanElement | SVGSVGElement> {
    icon: HTMLSpanElement | SVGSVGElement | null;
}
