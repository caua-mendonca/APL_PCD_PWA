import { FieldPath, FieldValues } from "react-hook-form"

// ============================================================================
// FORM TYPES
// ============================================================================

export type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> = {
  name: TName
}

export type FormItemContextValue = {
  id: string
}
