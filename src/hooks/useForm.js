import { useState, useCallback } from "react";

/**
 * Custom hook abstracting controlled-input state so components don't
 * repeat the same value/onChange wiring.
 */
export function useForm(initialValue = "") {
  const [value, setValue] = useState(initialValue);

  const handleChange = useCallback((e) => {
    setValue(e.target.value);
  }, []);

  const reset = useCallback(() => setValue(initialValue), [initialValue]);

  return { value, setValue, handleChange, reset };
}
