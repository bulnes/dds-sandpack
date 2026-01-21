import { KeyboardFocus } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSTabsItemProps } from '../header/item/Item.types';

export interface DDSTabsHeaderContextValue {
    hasOverflowMenu: boolean;
    itemsVisibility: any[];
    keyboardFocusItems: any[];
    keyboardFocus: KeyboardFocus<DDSTabsItemProps>;
}
export declare const DDSTabsHeaderContext: import('react').Context<DDSTabsHeaderContextValue | null>;
export declare const useTabsHeaderContext: () => DDSTabsHeaderContextValue;
