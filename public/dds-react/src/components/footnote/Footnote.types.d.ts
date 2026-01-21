import { DDSDefaultAPI } from '../../types/api';
import { Localization } from '../../../core/components/footnote/footnote.types';
import { ReactNode } from 'react';

export interface DDSFootnoteProps extends React.HTMLAttributes<HTMLDivElement> {
    localization?: Localization;
    children: ReactNode;
}
export type DDSFootnoteAPI = DDSDefaultAPI<HTMLDivElement>;
