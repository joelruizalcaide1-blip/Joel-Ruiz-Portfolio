/**
 * Note: This interface may be incomplete.
 * Unresolved spread operators: paddingControl, borderRadiusControl
 * These may contain additional properties from external modules.
 */
export interface Audio3Props {
  /**
   * Source — pass as `srcType` not `source`.
   * Options: "URL" | "Upload"
   */
  srcType?: 'URL' | 'Upload';
  /**
   *  
   */
  srcUrl?: string;
  /**
   *  
   */
  srcFile?: string;
  /**
   * Playing
   */
  playing?: boolean;
  /**
   * Loop
   */
  loop?: boolean;
  /**
   * Progress
   * Range: min: 0, max: 100
   */
  progress?: number;
  /**
   * Range: min: 0, max: 100
   */
  volume?: number;
  /**
   * Progress — pass as `progressColor` not `progress`.
   */
  progressColor?: string;
  /**
   * Track — pass as `trackColor` not `track`.
   */
  trackColor?: string;
  /**
   * Player — pass as `background` not `player`.
   */
  background?: string;
  /**
   * Font
   */
  font?: string;
  /**
   * Range: min: 0, max: 100
   */
  gap?: number;
  /**
   * Play/Pause — pass as `showPlayPause` not `play/pause`.
   */
  showPlayPause?: boolean;
  /**
   * Track — pass as `showTrack` not `track`.
   */
  showTrack?: boolean;
  /**
   * Time — pass as `showTime` not `time`.
   */
  showTime?: boolean;
  /**
   * On Leave — pass as `pauseOnExit` not `onLeave`.
   */
  pauseOnExit?: boolean;
  /**
   * On Play — pass as `onPlayGlobalPauseOption` not `onPlay`.
   * Options: "continue" | "pause"
   */
  onPlayGlobalPauseOption?: 'continue' | 'pause';
  onPlay?: () => void;
  onPause?: () => void;
  onEnd?: () => void;
  onTimeUpdate?: () => void;
  /** Additional properties */
  [key: string]: unknown;
}
