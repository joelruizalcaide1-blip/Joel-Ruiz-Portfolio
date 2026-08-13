export interface HomemainProps {
  /**
   * Variant
   * Friendly names map to internal IDs:
   *   "Desktop" → gKcw4mII_
   *   "Phone" → VKZlcRVVw
   *   "Tablet" → RsFybKvOD
   */
  variant?: 'Desktop' | 'Phone' | 'Tablet' | 'gKcw4mII_' | 'RsFybKvOD' | 'VKZlcRVVw';
  /** Additional properties */
  [key: string]: unknown;
}
