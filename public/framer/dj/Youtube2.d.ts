/**
 * Note: This interface may be incomplete.
 * Unresolved spread operators: borderRadiusControl, defaultEvents
 * These may contain additional properties from external modules.
 */
export interface Youtube2Props {
  /**
   * Video — pass as `url` not `video`.
   */
  url?: string;
  /**
   * Autoplay — pass as `play` not `autoplay`.
   */
  play?: string;
  /**
   * Mute — pass as `shouldMute` not `mute`.
   */
  shouldMute?: boolean;
  /**
   * Thumbnail
   */
  thumbnail?: string;
  /**
   * Color — pass as `isRed` not `color`.
   */
  isRed?: boolean;
  border?: string;
  /**
   * Shadows — pass as `boxShadow` not `shadows`.
   */
  boxShadow?: string;
  /** Additional properties */
  [key: string]: unknown;
}
