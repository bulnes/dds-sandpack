import { PropsWithChildren } from 'react';

export interface DDSActionMenuGroupProps extends PropsWithChildren, React.HTMLAttributes<HTMLLIElement> {
    label?: string;
}
