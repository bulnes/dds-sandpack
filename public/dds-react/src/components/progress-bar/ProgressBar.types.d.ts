import { DDSHelperTextProps } from '../helper-text/HelperText.types';
import { DDSLabelProps } from '../label/Label.types';
import { Placement, Size } from '../../../core/components/progress-bar/progress-bar.types';
import { DDSDefaultAPI } from 'src/types/api';
import { HTMLAttributes } from 'react';

export interface DDSProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    indeterminate?: boolean;
    label?: DDSLabelProps["children"] | DDSLabelProps;
    localization?: Localization;
    maxValue?: number;
    placement?: Placement;
    size?: Size;
    steps?: boolean;
    value?: number;
}
export type Localization = {
    successMessage?: string;
    percentFormat?: string;
    stepsFormat?: string;
};
export type DDSProgressBarAPI = DDSDefaultAPI<HTMLDivElement>;
