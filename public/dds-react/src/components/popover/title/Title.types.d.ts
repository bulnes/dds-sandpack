import { ReactNode } from 'react';

export interface DDSPopoverTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}
