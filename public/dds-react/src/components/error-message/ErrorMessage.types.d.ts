import { ReactNode } from 'react';

export interface DDSErrorMessageProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    hasIcon?: boolean;
}
