export interface DDSDatePickerContext {
    close: (focusInput?: boolean) => void;
    isOpen: boolean;
    isPositioned: boolean;
    selectedDate: Date | null;
    setSelectedDate: (date: Date | null) => void;
}
export declare const DDSDatePickerContext: import('react').Context<DDSDatePickerContext | null>;
export declare const useDatePickerContext: () => DDSDatePickerContext;
