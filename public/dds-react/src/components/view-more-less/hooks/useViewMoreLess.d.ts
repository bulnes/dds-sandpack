interface UseViewMoreLessProps {
    open: boolean;
    className?: string;
}
export declare const useViewMoreLess: (props: UseViewMoreLessProps) => {
    focusProps: {
        onBlur: () => void;
        tabIndex: number | undefined;
        ref: import('react').MutableRefObject<any>;
        className: string | undefined;
    };
};
export {};
