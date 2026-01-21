import { OptgroupHTMLAttributes } from 'react';

export interface DDSSelectOptGroupProps extends OptgroupHTMLAttributes<HTMLOptGroupElement> {
    label: string;
    inactive?: boolean;
}
