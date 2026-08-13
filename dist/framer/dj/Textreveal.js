var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/mjNwB6oTtfBVhGioIiLK/bDmrINY0xyMZwhBLuauW/TextReveal_1.js
import { jsx as _jsx } from "react/jsx-runtime";
import { useRef, useEffect, useState } from "react";
import { addPropertyControls, ControlType, RenderTarget } from "./_framer-runtime.js";
function TextReveal(props) {
  const { text = "This text unblurs and fades in word by word as you scroll", baseColor = "#888888", revealColor = "#000000", font = { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" }, fullRevealDistance = 1e3, initialBlur = 3, tag = "p", fitText = false, minFontSize = 16, maxFontSize = 72, style = {} } = props;
  const outerRef = useRef(null);
  const containerRef = useRef(null);
  const animationFrameRef = useRef(null);
  const words = (text || "").split(" ");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSize, setFontSize] = useState(font?.fontSize || 24);
  const isCanvas = RenderTarget.current() === RenderTarget.canvas;
  useEffect(() => {
    if (!fitText)
      return;
    const handleResize = () => {
      if (!containerRef.current || typeof __dai_window === "undefined")
        return;
      const containerWidth = containerRef.current.offsetWidth || __dai_window.innerWidth;
      const baseFontSize = parseInt(font?.fontSize) || 24;
      const baseWidth = 1e3;
      const scaledFontSize = baseFontSize * (containerWidth / baseWidth);
      const clampedSize = Math.max(minFontSize, Math.min(maxFontSize, scaledFontSize));
      setFontSize(clampedSize);
    };
    handleResize();
    __dai_window.addEventListener("resize", handleResize);
    return () => {
      __dai_window.removeEventListener("resize", handleResize);
    };
  }, [fitText, font?.fontSize, minFontSize, maxFontSize]);
  useEffect(() => {
    if (isCanvas)
      return;
    let startPosition = 0;
    let containerHeight = 0;
    let endPosition = 0;
    const updateScrollPositions = () => {
      if (outerRef.current) {
        const rect = outerRef.current.getBoundingClientRect();
        startPosition = __dai_window.scrollY + rect.top;
        containerHeight = rect.height;
        endPosition = startPosition + fullRevealDistance;
      }
    };
    const handleScroll = () => {
      if (!outerRef.current)
        return;
      const currentScroll = __dai_window.scrollY;
      const elementTop = startPosition - currentScroll;
      const visibleHeight = __dai_window.innerHeight - elementTop;
      const progress = (visibleHeight - containerHeight) / (fullRevealDistance - containerHeight);
      setScrollProgress(Math.max(0, Math.min(1, progress)));
    };
    const trackScroll = () => {
      handleScroll();
      animationFrameRef.current = requestAnimationFrame(trackScroll);
    };
    const initializeScrollTracking = () => {
      updateScrollPositions();
      handleScroll();
      animationFrameRef.current = requestAnimationFrame(trackScroll);
    };
    __dai_window.addEventListener("resize", updateScrollPositions);
    initializeScrollTracking();
    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      __dai_window.removeEventListener("resize", updateScrollPositions);
    };
  }, [fullRevealDistance, isCanvas]);
  useEffect(() => {
    if (!fitText || isCanvas)
      return;
    const handleResize = () => {
      if (!containerRef.current || typeof __dai_window === "undefined")
        return;
      const containerWidth = containerRef.current.offsetWidth || __dai_window.innerWidth;
      const baseFontSize = parseInt(font?.fontSize) || 24;
      const baseWidth = 1e3;
      const scaledFontSize = baseFontSize * (containerWidth / baseWidth);
      const clampedSize = Math.max(minFontSize, Math.min(maxFontSize, scaledFontSize));
      setFontSize(clampedSize);
    };
    handleResize();
    __dai_window.addEventListener("resize", handleResize);
    return () => {
      __dai_window.removeEventListener("resize", handleResize);
    };
  }, [fitText, font?.fontSize, minFontSize, maxFontSize, isCanvas]);
  const Tag = tag;
  return /* @__PURE__ */ _jsx("div", { ref: outerRef, style: {
    minWidth: 5,
    minHeight: 5,
    width: style.width || 100,
    // Remove fixed height, let height fit content
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    ...style
  }, children: /* @__PURE__ */ _jsx(Tag, { ref: containerRef, style: { position: "sticky", top: 0, fontFamily: font?.fontFamily, fontWeight: font?.fontWeight, fontSize: fitText ? `${fontSize}px` : font?.fontSize, lineHeight: font?.lineHeight, letterSpacing: font?.letterSpacing, textAlign: font?.textAlign, margin: 0, padding: 0, width: "100%", minWidth: 5, minHeight: 5 }, children: words.map((word, index) => {
    const wordProgress = isCanvas ? 1 : scrollProgress * words.length - index;
    const progress = Math.max(0, Math.min(1, wordProgress));
    const blurAmount = initialBlur * (1 - progress);
    const color = progress === 1 ? revealColor : baseColor;
    return /* @__PURE__ */ _jsx("span", { style: { display: "inline-block", marginRight: "0.25em", filter: `blur(${blurAmount}px)`, color, transition: "filter 0.2s ease-out, color 0.2s ease-out" }, children: word }, index);
  }) }) });
}
addPropertyControls(TextReveal, { text: { type: ControlType.String, title: "Text", displayTextArea: true }, baseColor: { type: ControlType.Color, title: "Base Color", defaultValue: "#888888" }, revealColor: { type: ControlType.Color, title: "Reveal Color", defaultValue: "#000000" }, font: { type: ControlType.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" } }, fullRevealDistance: { type: ControlType.Number, title: "Full Reveal Distance", min: 100, max: 5e3, step: 10, defaultValue: 1e3 }, initialBlur: { type: ControlType.Number, title: "Initial Blur", min: 0, max: 10, step: 0.5, defaultValue: 3 }, tag: { type: ControlType.Enum, title: "Tag", options: ["p", "h1", "h2", "h3"], optionTitles: ["P", "H1", "H2", "H3"], defaultValue: "p", displaySegmentedControl: true }, fitText: { type: ControlType.Boolean, title: "Responsive Text", defaultValue: false, enabledTitle: "On", disabledTitle: "Off", description: "Scale font size based on screen width" }, minFontSize: { type: ControlType.Number, title: "Min Font Size", defaultValue: 16, min: 8, max: 48, step: 1, unit: "px", hidden: ({ fitText }) => !fitText }, maxFontSize: { type: ControlType.Number, title: "Max Font Size", defaultValue: 72, min: 24, max: 200, step: 1, unit: "px", hidden: ({ fitText }) => !fitText } });
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "TextReveal", "slots": [], "annotations": { "framerContractVersion": "1", "framerSupportedLayoutHeight": "auto", "framerSupportedLayoutWidth": "any-prefer-fixed" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  TextReveal as default
};
