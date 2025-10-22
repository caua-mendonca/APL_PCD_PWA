import React, { useContext } from "react"
import { useFormContext } from "react-hook-form"
import type { FormFieldContextValue, FormItemContextValue } from "@/types/form"

// ============================================================================
// CONTEXTS
// ============================================================================

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
)

const FormItemContext = React.createContext<FormItemContextValue>(
  {} as FormItemContextValue
)

// ============================================================================
// HOOK
// ============================================================================

/**
 * Custom hook to access form field state and context
 * @returns Form field state and IDs for accessibility
 */
export const useFormField = () => {
  const fieldContext = useContext(FormFieldContext)
  const itemContext = useContext(FormItemContext)
  const { getFieldState, formState } = useFormContext()

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>")
  }

  const fieldState = getFieldState(fieldContext.name, formState)
  const { id } = itemContext

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    ...fieldState,
  }
}

// Export contexts for use in form components
export { FormFieldContext, FormItemContext }
