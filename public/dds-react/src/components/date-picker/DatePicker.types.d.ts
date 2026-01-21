import { DDSDefaultAPI } from '../../types/api';
import { DDSErrorMessageProps } from '../error-message/ErrorMessage.types';
import { DDSHelperTextProps } from '../helper-text/HelperText.types';
import { DDSLabelProps } from '../label/Label.types';
import { InputHTMLAttributes } from 'react';
import { WeekStart } from '../../../core/components/date-picker/calendar.types';
import { Size } from '../../../core/components/date-picker/date-picker.types';

export interface DDSDatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "defaultValue" | "size" | "value"> {
    closeOnScroll?: boolean;
    defaultValue?: Date | null;
    displayTodayButton?: boolean;
    endDate?: Date;
    errorMessage?: DDSErrorMessageProps["children"] | DDSErrorMessageProps;
    helperText?: DDSHelperTextProps["children"] | DDSHelperTextProps;
    format?: string;
    inactive?: boolean;
    inactiveDates?: Date[];
    label?: DDSLabelProps["children"] | DDSLabelProps;
    locale?: string;
    localization?: Localization;
    onDateChange?: (date: Date | null) => void;
    onErrorChange?: (errorMessage: string) => void;
    predictiveParser?: boolean;
    size?: Size;
    startDate?: Date;
    value?: Date | null;
    weekStart?: WeekStart;
}
export interface DDSDatePickerAPI extends DDSDefaultAPI<HTMLInputElement> {
    clear: () => void;
    value: Date | null;
}
export interface Localization {
    cancelLabel?: string;
    confirmLabel?: string;
    dateParserInvalidDayErrorMessage?: string;
    dateParserInvalidLengthErrorMessage?: string;
    dateParserInvalidMonthErrorMessage?: string;
    dateParserLetterError?: string;
    dateParserNoSeparatorErrorMessage?: string;
    dateParserPredictiveParserErrorMessage?: string;
    /**
     * NOTE: core have invalidDateErrorMessage deprecated for some reason
     * In core this variable is called unavailable and this names don't have any context
     * We rather sticking with the ErrorMessage suffix to match with other error messages we have in the component
     */
    invalidDateErrorMessage?: string;
    srCalendarButtonLabel?: string;
    srCalendarLabel?: string;
    srDateParserLabel?: string;
    srKeyboardControlInstructions?: string;
    srMonthLabel?: string;
    srNextLabel?: string;
    srPrevLabel?: string;
    srTodayCellLabel?: string;
    srYearLabel?: string;
    todayLabel?: string;
    /**
     * NOTE: core have unavailableDateErrorMessage deprecated for some reason
     * In core this variable is called unavailable and this names don't have any context
     * We rather sticking with the ErrorMessage suffix to match with other error messages we have in the component
     */
    unavailableDateErrorMessage?: string;
}
