export interface KeyboardFocusProps<T> {
    focusedIndex?: {
        y: number;
    };
    loop?: boolean;
    items: (KeyboardFocusItemProps & T)[];
}
export interface KeyboardFocusItemProps {
    index?: {
        y: number;
    };
    inactive?: boolean;
}
export interface KeyboardFocus<T> {
    focusedIndex: {
        y: number;
    };
    focusedItem: (KeyboardFocusItemProps & T) | undefined;
    moveDown: () => number;
    moveTo: (y: number) => void;
    moveUp: () => number;
    resetIndex: () => void;
    setFocusedIndex: React.Dispatch<React.SetStateAction<{
        y: number;
    }>>;
}
