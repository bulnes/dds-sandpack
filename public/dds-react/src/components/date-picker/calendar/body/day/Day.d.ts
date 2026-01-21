import { DDSDatePickerProps, Localization } from '../../../DatePicker.types';

declare const DDSDatePickerCalendarDay: {
    (props: DDSDatePickerProps & {
        slotIndex: number;
        date: Date;
        localization: Required<Localization>;
    }): JSX.Element;
    displayName: string;
};
export default DDSDatePickerCalendarDay;
