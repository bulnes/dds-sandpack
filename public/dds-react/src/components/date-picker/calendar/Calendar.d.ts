import { DDSDatePickerProps, Localization } from '../DatePicker.types';

declare const DDSDatePickerCalendar: {
    (props: DDSDatePickerProps & {
        localization: Required<Localization>;
    }): JSX.Element;
    displayName: string;
};
export default DDSDatePickerCalendar;
