import { Dispatch, SetStateAction } from 'react';

export interface DDSDatePickerCalendarContext {
    currentDate: Date;
    focusedDate: Date;
    preventDayFocus: boolean;
    setCurrentDate: Dispatch<SetStateAction<Date>>;
    setFocusedDate: Dispatch<SetStateAction<Date>>;
    setPreventDayFocus: Dispatch<SetStateAction<boolean>>;
}
export declare const DDSDatePickerCalendarContext: import('react').Context<DDSDatePickerCalendarContext | null>;
export declare const useDatePickerCalendarContext: () => DDSDatePickerCalendarContext;
