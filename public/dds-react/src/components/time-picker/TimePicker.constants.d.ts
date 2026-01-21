import { Localization } from './TimePicker.types';

export declare const componentClasses: {
    srOnly: string;
    base: "dds__time-picker";
    sizes: {
        readonly sm: "dds__time-picker--sm";
        readonly lg: "";
    };
    invalid: "dds__time-picker--invalid";
    invalidFeedback: "dds__time-picker__invalid-feedback";
    input: {
        readonly container: "dds__time-picker__input-container";
        readonly wrapper: "dds__time-picker__input-wrapper";
        readonly field: "dds__time-picker__input";
    };
    iconsWrapper: "dds__time-picker__icons-wrapper";
    chevron: "dds__time-picker__chevron";
    errorIcon: "dds__time-picker__error__icon";
    popup: {
        readonly base: "dds__time-picker__popup";
        readonly hidden: "dds__time-picker__popup--hidden";
    };
    list: "dds__time-picker__list";
    listItem: "dds__time-picker__list-item";
    listItemLabel: "dds__time-picker__list-item-label";
    listItemHighlighted: "dds__time-picker__list-item--highlighted";
    listItemSelected: "dds__time-picker__list-item--selected";
    selectedIcon: "dds__time-picker__selected__icon";
};
export declare const interval: {
    "15": number;
    "30": number;
    "45": number;
    "60": number;
};
export declare const timeFormat: {
    "12": number;
    "24": number;
};
export declare const defaultLocalization: Required<Localization>;
