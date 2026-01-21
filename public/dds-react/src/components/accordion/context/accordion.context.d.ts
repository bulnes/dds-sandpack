import { KeyboardFocus } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';

export interface DDSAccordionContextValue {
    animation: boolean;
    expandedItems: string[];
    toggleItem: (id: string) => void;
    keyboardFocus: KeyboardFocus<{
        id: string | undefined;
    }>;
    items: any[];
    subscribeItem: (item: any) => void;
    unsubscribeItem: (item: any) => void;
}
export declare const DDSAccordionContext: import('react').Context<DDSAccordionContextValue | null>;
export declare const useAccordionContext: () => DDSAccordionContextValue;
