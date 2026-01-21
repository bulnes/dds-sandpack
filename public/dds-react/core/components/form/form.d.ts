export declare const componentName = "Form";
export declare const defaultProps: {
    readonly fallbackErrorMessage: "Error";
};
export declare const sizes: {
    sm: string;
    lg: string;
};
export declare const densities: {
    default: string;
    compact: string;
    comfy: string;
};
export declare const componentClasses: {
    readonly form: {
        readonly base: "dds__form";
        readonly validated: "dds__form--was-validated";
        readonly invalid: "dds__form--invalid";
    };
    readonly section: "dds__form__section";
    readonly field: "dds__form__field";
    readonly fieldIconInvalid: "dds____field--icon-invalid";
    readonly inputIconEnd: "dds__input-text__icon-end";
    readonly submit: "dds__form__submit";
};
export declare const fieldTypes: {
    readonly inputText: {
        readonly field: "dds__input-text__container";
        readonly control: "dds__input-text";
    };
    readonly select: {
        readonly field: "dds__select";
        readonly control: "dds__select__field";
    };
    readonly dropdown: {
        readonly field: "dds__dropdown";
        readonly control: "dds__dropdown__input-field-hidden";
    };
    readonly radio: {
        readonly field: "dds__radio-button";
        readonly control: "dds__radio-button__input";
    };
    readonly checkbox: {
        readonly field: "dds__checkbox";
        readonly control: "dds__checkbox__input";
    };
    readonly checkboxGroup: {
        readonly field: "dds__checkbox-group";
        readonly control: "dds__checkbox__input";
    };
    readonly textarea: {
        readonly field: "dds__text-area__container";
        readonly control: "dds__text-area";
    };
    readonly datePicker: {
        readonly field: "dds__date-picker";
        readonly control: "dds__date-picker__input";
    };
    readonly timePicker: {
        readonly field: "dds__time-picker";
        readonly control: "dds__time-picker__input";
    };
    readonly fileInput: {
        readonly field: "dds__file-input";
        readonly control: "dds__file-input__control";
    };
};
export declare const errorClasses: readonly ["dds__error-text", "dds__invalid-feedback", "dds__date-picker__invalid-feedback"];
export declare const helperClasses: readonly ["dds__helper-text", "dds__input-text__helper", "dds__select__helper", "dds__date-picker__helper"];
