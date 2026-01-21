/**
 * A hook that can be used to create a hybrid prop that can be used as a controlled or uncontrolled
 * prop.
 * @returns A tuple containing the computed value and the function that should be called when the
 * prop is changed
 */
export declare function useHybridProp<T>(
/**
 * The controlled value that can be used to control the value of the component.
 * This should always be used with the propChange function.
 */
controlledValue: T | undefined, 
/**
 * The function that should be called when the controlled value changes.
 * This should always be used with the prop prop.
 */
controlledValueChange: ((value: T) => void) | undefined, 
/**
 * The default value to use when the prop is uncontrolled.
 */
uncontrolledValue: T | undefined, 
/**
 * The value to use when the prop is neither uncontrolled or controlled by the user.
 */
fallbackValue: T, 
/**
 * Map of the names [controlledValue, controlledValueChange, uncontrolledValue]
 * We include this map to be able to properly send the prop name back to the user.
 */
propNames: string[]): [T, (value: T) => void, boolean];
