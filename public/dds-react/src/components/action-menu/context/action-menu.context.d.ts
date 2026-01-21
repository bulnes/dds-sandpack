import { KeyboardFocus } from '../../../hooks/useKeyboardFocus/useKeyboardFocus.types';
import { DDSActionMenuActionProps } from '../items/action/Action.types';
import { DDSActionMenuLinkProps } from '../items/link/Link.types';
import { DDSActionMenuOptionProps } from '../items/option/Option.types';

export type ActionMenuItems = DDSActionMenuOptionProps & DDSActionMenuLinkProps & DDSActionMenuActionProps;
export interface DDSActionMenuContextValue {
    closeOnItemClick: boolean;
    close: () => void;
    keyboardFocus: KeyboardFocus<ActionMenuItems>;
    onSelectionChange: (selectedOptions: string[]) => void;
    selectedOptions: string[];
}
export declare const DDSActionMenuContext: import('react').Context<DDSActionMenuContextValue | null>;
export declare const useActionMenuContext: () => DDSActionMenuContextValue;
