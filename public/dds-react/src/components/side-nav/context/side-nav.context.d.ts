import { DDSSideNavProps } from '../SideNav.types';

export type NonUndefined<T> = T extends undefined ? never : T;
export interface DDSSideNavContextValue {
    expanded: NonUndefined<DDSSideNavProps["expanded"]>;
    defaultExpandedGroups: DDSSideNavProps["defaultExpandedGroups"];
    onExpandedChange: NonUndefined<DDSSideNavProps["onExpandedChange"]>;
    onSelectedItemChange: NonUndefined<DDSSideNavProps["onSelectedItemChange"]>;
    selectedItem: NonUndefined<DDSSideNavProps["selectedItem"]>;
    selectedItemRef: HTMLLIElement | null;
    setSelectedItemRef: (item: HTMLLIElement | null) => void;
}
export declare const SideNavContext: import('react').Context<DDSSideNavContextValue | undefined>;
export declare const useSideNavContext: () => DDSSideNavContextValue;
