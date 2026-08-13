export interface Textreveal2Props {
  /**
   * Text
   */
  text?: string;
  /**
   * Base Color
   * @default "#888888"
   */
  baseColor?: string;
  /**
   * Reveal Color
   * @default "#000000"
   */
  revealColor?: string;
  /**
   * Font
   * @default {"fontSize":24,"lineHeight":1.5,"letterSpacing":"0em","variant":"Regular","textAlign":"left"}
   */
  font?: string;
  /**
   * Full Reveal Distance
   * Range: min: 100, max: 5000, step: 10
   * @default 1000
   */
  fullRevealDistance?: number;
  /**
   * Initial Blur
   * Range: min: 0, max: 10, step: 0.5
   * @default 3
   */
  initialBlur?: number;
  /**
   * Tag
   * Options: "p" | "h1" | "h2" | "h3"
   * @default "p"
   */
  tag?: 'p' | 'h1' | 'h2' | 'h3';
  /**
   * Responsive Text — pass as `fitText` not `responsiveText`.
   * @default false
   */
  fitText?: boolean;
  /**
   * Min Font Size
   * Range: min: 8, max: 48, step: 1
   * @default 16
   */
  minFontSize?: number;
  /**
   * Max Font Size
   * Range: min: 24, max: 200, step: 1
   * @default 72
   */
  maxFontSize?: number;
  /** Additional properties */
  [key: string]: unknown;
}
