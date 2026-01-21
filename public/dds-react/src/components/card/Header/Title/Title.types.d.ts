import { HTMLAttributes, ReactNode } from 'react';

export interface DDSCardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    headingLevel?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}
