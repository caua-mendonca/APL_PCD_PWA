// ============================================================================
// FORM UTILITIES
// ============================================================================

/**
 * Generates unique IDs for form elements
 */
export const generateFormId = (baseId: string, suffix: string): string => {
  return `${baseId}-${suffix}`
}

/**
 * Form ID suffixes
 */
export const FORM_ID_SUFFIXES = {
  ITEM: 'form-item',
  DESCRIPTION: 'form-item-description',
  MESSAGE: 'form-item-message',
} as const

/**
 * CSS classes for form elements
 */
export const FORM_CLASSES = {
  ITEM: 'space-y-2',
  LABEL_ERROR: 'text-destructive',
  DESCRIPTION: 'text-sm text-muted-foreground',
  MESSAGE: 'text-sm font-medium text-destructive',
} as const
