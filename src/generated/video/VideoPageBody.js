var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/o28TB8ynICMCcRtIsPA4/oBhga4yTVSwUp4H9sHOz/yTNHlzOjN.js
import { jsx as _jsx8, jsxs as _jsxs3 } from "react/jsx-runtime";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls8, ComponentViewportProvider, ControlType as ControlType11, cx as cx5, forwardLoader, getFonts, getFontsFromSharedStyle as getFontsFromSharedStyle2, getLoadingLazyAtYPosition, Image as Image1, RichText as RichText2, SmartComponentScopedContainer, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useVariantState as useVariantState2, withCSS as withCSS6, withFX } from "./_framer-runtime.js";
import { LayoutGroup as LayoutGroup2, motion as motion5, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React7 from "react";
import { useRef as useRef6 } from "react";

// http-url:https://framerusercontent.com/modules/2QGlX864pmL5cxqknTvK/sudwzLB4XBD5Atme8MXS/UvPxI2Cnv.js
import { jsx as _jsx } from "react/jsx-runtime";
import { addPropertyControls, ControlType, cx, motion, useSVGTemplate, withCSS } from "./_framer-runtime.js";
import * as React from "react";
import { forwardRef as forwardRef2 } from "react";
var mask = "var(--framer-icon-mask)";
var Base = /* @__PURE__ */ forwardRef2(function(props, ref) {
  return /* @__PURE__ */ _jsx("svg", { ...props, ref, children: props.children });
});
var MotionSVG = motion.create(Base);
var SVG = /* @__PURE__ */ forwardRef2((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx(MotionSVG, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx("svg", { ...rest, ref, children });
});
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12px" id="cPTa10O2f" transform="translate(6 3)" width="12px"/><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill="transparent" height="12px" id="K1KJBDfjt" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 3)" width="12px"/><path d="M 0 5.25 C 1.816 2.112 5.114 0 9 0 C 12.886 0 16.184 2.112 18 5.25" fill="transparent" height="5.25px" id="nuzXpJw0A" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 15)" width="18px"/></svg>';
var getProps = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps(props);
  const href = useSVGTemplate("1327812126", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-vWtJe", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-vWtJe { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-vWtJe");
Icon.displayName = "User";
var UvPxI2Cnv_default = Icon;
addPropertyControls(Icon, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType.Number } });

// http-url:https://framerusercontent.com/modules/hgMr2g96kcGEDPFkMF4X/Z6knuV4W9JO39sXiDbHl/nhE5uzhxF.js
import { jsx as _jsx2 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, motion as motion2, useSVGTemplate as useSVGTemplate2, withCSS as withCSS2 } from "./_framer-runtime.js";
import * as React2 from "react";
import { forwardRef as forwardRef4 } from "react";
var mask2 = "var(--framer-icon-mask)";
var Base2 = /* @__PURE__ */ forwardRef4(function(props, ref) {
  return /* @__PURE__ */ _jsx2("svg", { ...props, ref, children: props.children });
});
var MotionSVG2 = motion2.create(Base2);
var SVG2 = /* @__PURE__ */ forwardRef4((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx2(MotionSVG2, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx2("svg", { ...rest, ref, children });
});
var svg2 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.75 12 C 0.336 12 0 11.664 0 11.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15.75 0 C 16.164 0 16.5 0.336 16.5 0.75 L 16.5 11.25 C 16.5 11.664 16.164 12 15.75 12 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12px" id="zOILSRkC8" transform="translate(2.25 6)" width="16.5px"/><path d="M 0.75 12 C 0.336 12 0 11.664 0 11.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15.75 0 C 16.164 0 16.5 0.336 16.5 0.75 L 16.5 11.25 C 16.5 11.664 16.164 12 15.75 12 Z" fill="transparent" height="12px" id="y3EH23Ec3" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(2.25 6)" width="16.5px"/><path d="M 0 3 L 4.5 0 L 4.5 9 L 0 6" fill="transparent" height="9px" id="VfHBjUae0" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(18.75 7.5)" width="4.5px"/></svg>';
var getProps2 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps2(props);
  const href = useSVGTemplate2("3312383153", svg2);
  return /* @__PURE__ */ _jsx2(SVG2, { ...restProps, className: cx2("framer-ewdLd", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx2("use", { href }) });
});
var css2 = [`.framer-ewdLd { -webkit-mask: ${mask2}; aspect-ratio: 1; display: block; mask: ${mask2}; width: 24px; }`];
var Icon2 = withCSS2(Component2, css2, "framer-ewdLd");
Icon2.displayName = "Video Camera";
var nhE5uzhxF_default = Icon2;
addPropertyControls2(Icon2, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType2.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType2.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType2.Number } });

// http-url:https://framerusercontent.com/modules/NEd4VmDdsxM3StIUbddO/pRRgk0dcN3gDaE0WpAE7/YouTube.js
import { jsx as _jsx3, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useReducer, useState as useState3 } from "react";
import { ControlType as ControlType6, addPropertyControls as addPropertyControls3 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType as ControlType3 } from "./_framer-runtime.js";
var containerStyles = {
  position: "relative",
  width: "100%",
  height: "100%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};
var emptyStateStyle = {
  ...containerStyles,
  borderRadius: 6,
  background: "rgba(136, 85, 255, 0.3)",
  color: "#85F",
  border: "1px dashed #85F",
  flexDirection: "column"
};
var defaultEvents = {
  onClick: {
    type: ControlType3.EventHandler
  },
  onMouseEnter: {
    type: ControlType3.EventHandler
  },
  onMouseLeave: {
    type: ControlType3.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType3.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType3.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType3.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType3.Enum,
    title: "Weight",
    options: [
      100,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      900
    ],
    optionTitles: [
      "Thin",
      "Extra-light",
      "Light",
      "Regular",
      "Medium",
      "Semi-bold",
      "Bold",
      "Extra-bold",
      "Black"
    ],
    hidden: ({ font }) => !font
  }
};

// http-url:https://framerusercontent.com/modules/D4TWeLfcxT6Tysr2BlYg/iZjmqdxVx1EOiM3k1FaW/useOnNavigationTargetChange.js
import { useIsInCurrentNavigationTarget } from "./_framer-runtime.js";
import { useEffect } from "react";

// http-url:https://framerusercontent.com/modules/ExNgrA7EJTKUPpH6vIlN/eiOrSJ2Ab5M9jPCvVwUz/useConstant.js
import { useRef } from "react";

// http-url:https://framerusercontent.com/modules/D2Lz5CmnNVPZFFiZXalt/QaCzPbriZBfXWZIIycFI/colorFromToken.js
import { Color } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/3mKFSGQqKHV82uOV1eBc/5fbRLvOpxZC0JOXugvwm/isMotionValue.js
import { MotionValue } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/xDiQsqBGXzmMsv7AlEVy/uhunpMiNsbXxzjlXsg1y/useUniqueClassName.js
import * as React3 from "react";

// http-url:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType4 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/eMBrwoqQK7h6mEeGQUH8/GuplvPJVjmxpk9zqOTcb/isBrowser.js
import { useMemo } from "react";

// http-url:https://framerusercontent.com/modules/v9AWX2URmiYsHf7GbctE/XxKAZ9KlhWqf5x1JMyyF/useOnChange.js
import { useEffect as useEffect3 } from "react";

// http-url:https://framerusercontent.com/modules/kNDwabfjDEb3vUxkQlZS/fSIr3AOAYbGlfSPgXpYu/useAutoMotionValue.js
import { useCallback, useEffect as useEffect4, useRef as useRef2 } from "react";
import { motionValue, animate, RenderTarget } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/cuQH4dmpDnV8YK1mSgQX/KqRXqunFjE6ufhpc7ZRu/useFontControls.js
import { fontStore } from "./_framer-runtime.js";
import { useEffect as useEffect5 } from "react";

// http-url:https://framerusercontent.com/modules/afBE9Yx1W6bY5q32qPxe/m3q7puE2tbo1S2C0s0CT/useRenderTarget.js
import { useMemo as useMemo2 } from "react";
import { RenderTarget as RenderTarget2 } from "./_framer-runtime.js";
function useIsOnCanvas() {
  const onCanvas = useMemo2(
    () => RenderTarget2.current() === RenderTarget2.canvas,
    []
  );
  return onCanvas;
}

// http-url:https://framerusercontent.com/modules/zGkoP8tPDCkoBzMdt5uq/0zFSjxIYliHxrQQnryFX/useControlledState.js
import * as React4 from "react";

// http-url:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType5 } from "./_framer-runtime.js";
function useRadius(props) {
  const { borderRadius, isMixedBorderRadius, topLeftRadius, topRightRadius, bottomRightRadius, bottomLeftRadius } = props;
  const radiusValue = useMemo3(
    () => isMixedBorderRadius ? `${topLeftRadius}px ${topRightRadius}px ${bottomRightRadius}px ${bottomLeftRadius}px` : `${borderRadius}px`,
    [
      borderRadius,
      isMixedBorderRadius,
      topLeftRadius,
      topRightRadius,
      bottomRightRadius,
      bottomLeftRadius
    ]
  );
  return radiusValue;
}
var borderRadiusControl = {
  borderRadius: {
    title: "Radius",
    type: ControlType5.FusedNumber,
    toggleKey: "isMixedBorderRadius",
    toggleTitles: [
      "Radius",
      "Radius per corner"
    ],
    valueKeys: [
      "topLeftRadius",
      "topRightRadius",
      "bottomRightRadius",
      "bottomLeftRadius"
    ],
    valueLabels: [
      "TL",
      "TR",
      "BR",
      "BL"
    ],
    min: 0
  }
};
var paddingControl = {
  padding: {
    type: ControlType5.FusedNumber,
    toggleKey: "paddingPerSide",
    toggleTitles: [
      "Padding",
      "Padding per side"
    ],
    valueKeys: [
      "paddingTop",
      "paddingRight",
      "paddingBottom",
      "paddingLeft"
    ],
    valueLabels: [
      "T",
      "R",
      "B",
      "L"
    ],
    min: 0,
    title: "Padding"
  }
};

// http-url:https://framerusercontent.com/modules/NEd4VmDdsxM3StIUbddO/pRRgk0dcN3gDaE0WpAE7/YouTube.js
var PlayOptions;
(function(PlayOptions2) {
  PlayOptions2["Normal"] = "Off";
  PlayOptions2["Auto"] = "On";
  PlayOptions2["Loop"] = "Loop";
})(PlayOptions || (PlayOptions = {}));
var ThumbnailOptions;
(function(ThumbnailOptions2) {
  ThumbnailOptions2["High"] = "High Quality";
  ThumbnailOptions2["Medium"] = "Medium Quality";
  ThumbnailOptions2["Low"] = "Low Quality";
  ThumbnailOptions2["Off"] = "Off";
})(ThumbnailOptions || (ThumbnailOptions = {}));
function Youtube({ url, play, shouldMute, thumbnail, isRed, onClick, border, boxShadow, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp, title, ...props }) {
  const onCanvas = useIsOnCanvas();
  const isAutoplay = play !== "Off";
  const showThumbnail = onCanvas || thumbnail !== "Off" && !isAutoplay;
  const [isPreloading, preloadVideo] = useReducer(() => true, false);
  const [showVideo, startVideo] = useReducer(() => true, !showThumbnail);
  const [isHovered, setHovered] = useState3(false);
  const borderRadius = useRadius(props);
  const hasBorderRadius = borderRadius !== "0px 0px 0px 0px" && borderRadius !== "0px";
  if (url === "") {
    return /* @__PURE__ */ _jsx3(Instructions, {});
  }
  const parsedURL = parseVideoURL(url);
  if (parsedURL === void 0) {
    return /* @__PURE__ */ _jsx3(ErrorMessage, { message: "Invalid Youtube URL." });
  }
  const [videoId, embedURL, originalSearchParams] = parsedURL;
  const searchParams = embedURL.searchParams;
  if (originalSearchParams) {
    for (const [param, value] of originalSearchParams) {
      searchParams.set(param, value);
      if (param === "t")
        searchParams.set("start", value);
    }
  }
  searchParams.set("iv_load_policy", "3");
  searchParams.set("rel", "0");
  searchParams.set("modestbranding", "1");
  searchParams.set("playsinline", "1");
  if (!showVideo) {
    searchParams.set("autoplay", "0");
  } else if (isAutoplay || // when there is no thumbnail, we don't want to autoplay, unless video is started
  showThumbnail && showVideo) {
    searchParams.set("autoplay", "1");
  }
  if (isAutoplay && shouldMute) {
    searchParams.set("mute", "1");
  }
  if (play === "Loop") {
    searchParams.set("loop", "1");
    searchParams.set("playlist", videoId);
  }
  if (!isRed) {
    searchParams.set("color", "white");
  }
  const iframeProps = { title: title || "Youtube Video", allow: "presentation; fullscreen; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture", src: embedURL.href, frameBorder: "0", onClick, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp };
  return /* @__PURE__ */ _jsxs("article", { onPointerEnter: () => setHovered(true), onPointerLeave: () => setHovered(false), onPointerOver: preloadVideo, onKeyDown: startVideo, onClick: startVideo, style: {
    ...wrapperStyle,
    // We do NOT spread the border here anymore.
    // If we did, it would clip the video content inside.
    borderRadius,
    boxShadow,
    transform: (
      // Safari sometimes struggles to render border-radius:
      // - on the canvas when changing from 0 to any other value
      // - or when rendering an iframe
      hasBorderRadius && (showVideo || onCanvas) ? "translateZ(0.000001px)" : "unset"
    ),
    cursor: "pointer",
    overflow: "hidden"
  }, role: "presentation", children: [showThumbnail && /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx3("link", { rel: "preconnect", href: "https://i.ytimg.com" }), /* @__PURE__ */ _jsx3("img", { decoding: "async", src: getThumbnailURL(videoId, thumbnail), style: { ...videoStyle, objectFit: "cover" } })] }), isPreloading && /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx3("link", { rel: "dns-prefetch", href: "https://i.ytimg.com" }), /* @__PURE__ */ _jsx3("link", { rel: "preconnect", href: "https://www.youtube.com" }), /* @__PURE__ */ _jsx3("link", { rel: "dns-prefetch", href: "https://www.google.com" })] }), !onCanvas ? /* @__PURE__ */ _jsx3("iframe", { loading: !showVideo ? "lazy" : void 0, style: !showVideo ? { ...videoStyle, display: "none" } : videoStyle, ...iframeProps }) : null, border && /* @__PURE__ */ _jsx3("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", boxSizing: "border-box", borderRadius, ...border } }), showVideo ? null : /* @__PURE__ */ _jsx3(PlayButton, { onClick: startVideo, isHovered, isRed })] });
}
Youtube.displayName = "YouTube";
addPropertyControls3(Youtube, { url: { type: ControlType6.String, title: "Video" }, play: { type: ControlType6.Enum, title: "Autoplay", options: Object.values(PlayOptions) }, shouldMute: { title: "Mute", type: ControlType6.Boolean, enabledTitle: "Yes", disabledTitle: "No", hidden(props) {
  return props.play === "Off";
} }, thumbnail: { title: "Thumbnail", description: "Showing a thumbnail improves performance.", type: ControlType6.Enum, options: Object.values(ThumbnailOptions), hidden(props) {
  return props.play !== "Off";
} }, isRed: { title: "Color", type: ControlType6.Boolean, enabledTitle: "Red", disabledTitle: "White" }, ...borderRadiusControl, border: { type: ControlType6.Border, optional: true }, boxShadow: { type: ControlType6.BoxShadow, optional: true, title: "Shadows" }, ...defaultEvents });
var defaultProps = { url: "https://youtu.be/8AHPXm9Y6mI", play: "Off", shouldMute: true, thumbnail: "Medium Quality", isRed: true, boxShadow: null, border: null };
Youtube.defaultProps = defaultProps;
function parseVideoURL(urlString) {
  let url;
  try {
    url = new URL(urlString);
  } catch {
    const embedURL = getEmbedURL(urlString);
    return [urlString, embedURL, null];
  }
  const searchParams = url.searchParams;
  if (url.hostname === "youtube.com" || url.hostname === "www.youtube.com" || url.hostname === "youtube-nocookie.com" || url.hostname === "www.youtube-nocookie.com") {
    const pathSegments = url.pathname.slice(1).split("/");
    const page = pathSegments[0];
    if (page === "watch") {
      const videoId = url.searchParams.get("v");
      const embedURL = getEmbedURL(videoId);
      return [videoId, embedURL, searchParams];
    }
    if (page === "embed") {
      const videoId = pathSegments[1];
      return [videoId, url, searchParams];
    }
    if (page === "shorts" || page === "live") {
      const videoId = pathSegments[1];
      const embedURL = getEmbedURL(videoId);
      return [videoId, embedURL, searchParams];
    }
  }
  if (url.hostname === "youtu.be") {
    const videoId = url.pathname.slice(1);
    const embedURL = getEmbedURL(videoId);
    return [videoId, embedURL, searchParams];
  }
}
function getEmbedURL(videoId) {
  return new URL(`https://www.youtube.com/embed/${videoId}`);
}
function getThumbnailURL(videoId, res) {
  const pre = "https://i.ytimg.com/vi_webp/";
  const ext = "webp";
  switch (res) {
    case "Low Quality":
      return `${pre}${videoId}/hqdefault.${ext}`;
    case "Medium Quality":
      return `${pre}${videoId}/sddefault.${ext}`;
    case "High Quality":
      return `${pre}${videoId}/maxresdefault.${ext}`;
    default:
      return `${pre}${videoId}/0.${ext}`;
  }
}
function Instructions() {
  return /* @__PURE__ */ _jsx3("div", { style: { ...emptyStateStyle, overflow: "hidden" }, children: /* @__PURE__ */ _jsx3("div", { style: centerTextStyle, children: "To embed a Youtube video, add the URL to the properties\xA0panel." }) });
}
function ErrorMessage({ message }) {
  return /* @__PURE__ */ _jsx3("div", { className: "framerInternalUI-errorPlaceholder", style: { ...containerStyles, overflow: "hidden" }, children: /* @__PURE__ */ _jsxs("div", { style: centerTextStyle, children: ["Error: ", message] }) });
}
function PlayButton({ onClick, isHovered, isRed }) {
  return /* @__PURE__ */ _jsx3("button", { onClick, "aria-label": "Play", style: buttonStyle, children: /* @__PURE__ */ _jsxs("svg", { height: "100%", version: "1.1", viewBox: "0 0 68 48", width: "100%", children: [/* @__PURE__ */ _jsx3("path", { d: "M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z", fill: isHovered ? isRed ? "#f00" : "#000" : "#212121", fillOpacity: isHovered ? isRed ? 1 : 0.8 : 0.8, style: { transition: "fill .1s cubic-bezier(0.4, 0, 1, 1), fill-opacity .1s cubic-bezier(0.4, 0, 1, 1)" } }), /* @__PURE__ */ _jsx3("path", { d: "M 45,24 27,14 27,34", fill: "#fff" })] }) });
}
var buttonStyle = { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 68, height: 48, padding: 0, border: "none", background: "transparent", cursor: "pointer" };
var wrapperStyle = { position: "relative", width: "100%", height: "100%" };
var centerTextStyle = { textAlign: "center", minWidth: 140 };
var videoStyle = { position: "absolute", top: 0, left: 0, height: "100%", width: "100%" };

// http-url:https://framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js
import { jsx as _jsx4 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType7, withCSS as withCSS3 } from "./_framer-runtime.js";
import Lenis from "lenis";
import { useEffect as useEffect7, useRef as useRef3 } from "react";
function SmoothScrollComponent(props) {
  const { intensity } = props;
  const lenis = useRef3(null);
  useEffect7(() => {
    if (lenis.current) {
      try {
        lenis.current.scrollTo(0, { immediate: true });
      } catch (error) {
        console.error("Error scrolling to top:", error);
      }
    }
  }, [lenis]);
  useEffect7(() => {
    const checkForStopScroll = () => {
      try {
        const stopScrollElement = document.querySelector("[data-frameruni-stop-scroll]");
        const htmlElement = document.documentElement;
        const hasHiddenOverflow = htmlElement && htmlElement.style && htmlElement.style.overflow === "hidden";
        if (lenis.current) {
          if (stopScrollElement || hasHiddenOverflow) {
            lenis.current.stop();
          } else {
            lenis.current.start();
          }
        }
      } catch (error) {
        console.error("Error in checkForStopScroll:", error);
      }
    };
    checkForStopScroll();
    let stopScrollObserver;
    let htmlStyleObserver;
    try {
      stopScrollObserver = new MutationObserver(checkForStopScroll);
      htmlStyleObserver = new MutationObserver(checkForStopScroll);
      if (document && document.documentElement) {
        stopScrollObserver.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-frameruni-stop-scroll"] });
        htmlStyleObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["style"] });
      }
    } catch (error) {
      console.error("Error setting up observers:", error);
    }
    return () => {
      try {
        if (stopScrollObserver)
          stopScrollObserver.disconnect();
        if (htmlStyleObserver)
          htmlStyleObserver.disconnect();
      } catch (error) {
        console.error("Error disconnecting observers:", error);
      }
    };
  }, []);
  useEffect7(() => {
    try {
      if (!document)
        return;
      const allElements = document.getElementsByTagName("*");
      for (let i = 0; i < allElements.length; i++) {
        const element = allElements[i];
        if (!element)
          continue;
        try {
          const computedStyle = __dai_window.getComputedStyle(element);
          if (computedStyle && computedStyle.getPropertyValue("overflow") === "auto") {
            element.setAttribute("data-lenis-prevent", "true");
          }
        } catch (styleError) {
          console.error("Error getting computed style:", styleError);
        }
      }
    } catch (error) {
      console.error("Error in overflow detection:", error);
    }
  }, []);
  useEffect7(() => {
    try {
      if (typeof Lenis !== "function") {
        console.error("Lenis is not available");
        return;
      }
      lenis.current = new Lenis({ duration: (intensity || 10) / 10 });
      const raf = (time) => {
        if (lenis.current) {
          try {
            lenis.current.raf(time);
            requestAnimationFrame(raf);
          } catch (error) {
            console.error("Error in animation frame:", error);
          }
        }
      };
      const animationId = requestAnimationFrame(raf);
      return () => {
        cancelAnimationFrame(animationId);
        if (lenis.current) {
          try {
            lenis.current.destroy();
            lenis.current = null;
          } catch (error) {
            console.error("Error destroying Lenis:", error);
          }
        }
      };
    } catch (error) {
      console.error("Error initializing Lenis:", error);
      return () => {
      };
    }
  }, [intensity]);
  useEffect7(() => {
    try {
      if (!document || !lenis.current)
        return;
      const anchorLinksData = Array.from(document.querySelectorAll("a[href]") || []).filter((element) => {
        if (!element)
          return false;
        const anchor = element;
        if (!anchor.href)
          return false;
        const isInternalLink = anchor.href.startsWith(__dai_window.location.origin) || anchor.href.startsWith("./") || anchor.href.startsWith("/");
        const hasHash = anchor.href.includes("#");
        return isInternalLink && hasHash;
      }).map((anchor) => {
        try {
          const anchorElement = anchor;
          const href = anchorElement.href.includes("#") ? `#${anchorElement.href.split("#").pop()}` : "";
          const decodedHref = href ? decodeURIComponent(href) : "";
          let scrollMargin = 0;
          try {
            if (decodedHref) {
              const targetElement = document.querySelector(decodedHref);
              if (targetElement) {
                const marginStyle = __dai_window.getComputedStyle(targetElement).scrollMarginTop;
                scrollMargin = marginStyle ? parseInt(marginStyle) || 0 : 0;
              }
            }
          } catch (targetError) {
            console.error("Error finding target element:", targetError);
          }
          return { href, scrollMargin, anchorElement };
        } catch (anchorError) {
          console.error("Error processing anchor:", anchorError);
          return null;
        }
      }).filter(Boolean);
      const handleClick = (e, href, scrollMargin) => {
        try {
          if (e && e.preventDefault)
            e.preventDefault();
          if (lenis.current && href) {
            lenis.current.scrollTo(href, { offset: -(scrollMargin || 0) });
          }
        } catch (error) {
          console.error("Error in anchor click handler:", error);
        }
      };
      const handlers = anchorLinksData.map(({ href, scrollMargin }) => (e) => handleClick(e, href, scrollMargin));
      anchorLinksData.forEach(({ anchorElement }, index) => {
        if (anchorElement && handlers[index]) {
          anchorElement.addEventListener("click", handlers[index]);
        }
      });
      return () => {
        anchorLinksData.forEach(({ anchorElement }, index) => {
          if (anchorElement && handlers[index]) {
            anchorElement.removeEventListener("click", handlers[index]);
          }
        });
      };
    } catch (error) {
      console.error("Error setting up anchor links:", error);
      return () => {
      };
    }
  }, [lenis]);
  return /* @__PURE__ */ _jsx4("div", { style: props.style });
}
var SmoothScroll = withCSS3(SmoothScrollComponent, ["html.lenis { height: auto; }", ".lenis.lenis-smooth { scroll-behavior: auto !important; }", ".lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }", ".lenis.lenis-stopped { overflow: hidden; }", ".lenis.lenis-scrolling iframe { pointer-events: none; }"], "");
var SmoothScroll_Prod_default = SmoothScroll;
SmoothScroll.displayName = "Smooth Scroll";
addPropertyControls4(SmoothScroll, { intensity: { title: "Intensity", type: ControlType7.Number, defaultValue: 10, min: 0, description: "More components at [Framer University](https://frameruni.link/cc)." } });

// http-url:https://framerusercontent.com/modules/mjNwB6oTtfBVhGioIiLK/bDmrINY0xyMZwhBLuauW/TextReveal_1.js
import { jsx as _jsx5 } from "react/jsx-runtime";
import { useRef as useRef4, useEffect as useEffect8, useState as useState4 } from "react";
import { addPropertyControls as addPropertyControls5, ControlType as ControlType8, RenderTarget as RenderTarget3 } from "./_framer-runtime.js";
function TextReveal(props) {
  const { text = "This text unblurs and fades in word by word as you scroll", baseColor = "#888888", revealColor = "#000000", font = { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" }, fullRevealDistance = 1e3, initialBlur = 3, tag = "p", fitText = false, minFontSize = 16, maxFontSize = 72, style = {} } = props;
  const outerRef = useRef4(null);
  const containerRef = useRef4(null);
  const animationFrameRef = useRef4(null);
  const words = (text || "").split(" ");
  const [scrollProgress, setScrollProgress] = useState4(0);
  const [fontSize, setFontSize] = useState4(font?.fontSize || 24);
  const isCanvas = RenderTarget3.current() === RenderTarget3.canvas;
  useEffect8(() => {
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
  useEffect8(() => {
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
  useEffect8(() => {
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
  return /* @__PURE__ */ _jsx5("div", { ref: outerRef, style: {
    minWidth: 5,
    minHeight: 5,
    width: style.width || 100,
    // Remove fixed height, let height fit content
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    ...style
  }, children: /* @__PURE__ */ _jsx5(Tag, { ref: containerRef, style: { position: "sticky", top: 0, fontFamily: font?.fontFamily, fontWeight: font?.fontWeight, fontSize: fitText ? `${fontSize}px` : font?.fontSize, lineHeight: font?.lineHeight, letterSpacing: font?.letterSpacing, textAlign: font?.textAlign, margin: 0, padding: 0, width: "100%", minWidth: 5, minHeight: 5 }, children: words.map((word, index) => {
    const wordProgress = isCanvas ? 1 : scrollProgress * words.length - index;
    const progress = Math.max(0, Math.min(1, wordProgress));
    const blurAmount = initialBlur * (1 - progress);
    const color = progress === 1 ? revealColor : baseColor;
    return /* @__PURE__ */ _jsx5("span", { style: { display: "inline-block", marginRight: "0.25em", filter: `blur(${blurAmount}px)`, color, transition: "filter 0.2s ease-out, color 0.2s ease-out" }, children: word }, index);
  }) }) });
}
addPropertyControls5(TextReveal, { text: { type: ControlType8.String, title: "Text", displayTextArea: true }, baseColor: { type: ControlType8.Color, title: "Base Color", defaultValue: "#888888" }, revealColor: { type: ControlType8.Color, title: "Reveal Color", defaultValue: "#000000" }, font: { type: ControlType8.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" } }, fullRevealDistance: { type: ControlType8.Number, title: "Full Reveal Distance", min: 100, max: 5e3, step: 10, defaultValue: 1e3 }, initialBlur: { type: ControlType8.Number, title: "Initial Blur", min: 0, max: 10, step: 0.5, defaultValue: 3 }, tag: { type: ControlType8.Enum, title: "Tag", options: ["p", "h1", "h2", "h3"], optionTitles: ["P", "H1", "H2", "H3"], defaultValue: "p", displaySegmentedControl: true }, fitText: { type: ControlType8.Boolean, title: "Responsive Text", defaultValue: false, enabledTitle: "On", disabledTitle: "Off", description: "Scale font size based on screen width" }, minFontSize: { type: ControlType8.Number, title: "Min Font Size", defaultValue: 16, min: 8, max: 48, step: 1, unit: "px", hidden: ({ fitText }) => !fitText }, maxFontSize: { type: ControlType8.Number, title: "Max Font Size", defaultValue: 72, min: 24, max: 200, step: 1, unit: "px", hidden: ({ fitText }) => !fitText } });

// http-url:https://framerusercontent.com/modules/9oUaetAEY4OVXwHagdoq/VVdu5refwyqnqx864zLZ/ABIDG920S.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css3 = [`.framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`, `@media (max-width: 1439px) and (min-width: 1200px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`];
var className = "framer-wPoRI";

// http-url:https://framerusercontent.com/modules/2j9hnOd85KI6yuxY8Iw5/ayJ6GGUTiG53sxpXxuhg/rcuh1bN8e.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["Inter-SemiBold", "Inter-Bold", "Inter-BoldItalic", "Inter-SemiBoldItalic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2", weight: "600" }] }];
var css4 = [`.framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 120px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1439px) and (min-width: 1200px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 100px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.06em; --framer-line-height: 110%; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 72px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 48px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-PYpxA";

// http-url:https://framerusercontent.com/modules/khRCPAPL0LzP8oLtIiV6/MsCpDIc6RXJtpIW0cVkk/g7J7gu__d.js
import { jsx as _jsx7, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls7, ControlType as ControlType10, cx as cx4, getFontsFromSharedStyle, Instance, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCSS as withCSS5 } from "./_framer-runtime.js";
import { LayoutGroup, motion as motion4, MotionConfigContext } from "framer-motion";
import * as React6 from "react";
import { useRef as useRef5 } from "react";

// http-url:https://framerusercontent.com/modules/EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js
import { jsx as _jsx6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType9, cx as cx3, motion as motion3, useSVGTemplate as useSVGTemplate3, withCSS as withCSS4 } from "./_framer-runtime.js";
import * as React5 from "react";
import { forwardRef as forwardRef6 } from "react";
var mask3 = "var(--framer-icon-mask)";
var Base3 = /* @__PURE__ */ forwardRef6(function(props, ref) {
  return /* @__PURE__ */ _jsx6("svg", { ...props, ref, children: props.children });
});
var MotionSVG3 = motion3.create(Base3);
var SVG3 = /* @__PURE__ */ forwardRef6((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx6(MotionSVG3, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx6("svg", { ...rest, ref, children });
});
var svg3 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 9.001 0 C 5.274 0 1.932 2.297 0.597 5.777 C -0.737 9.257 0.211 13.2 2.982 15.692 L 2.982 15.692 C 4.134 13.426 6.46 12 9.001 12 C 6.93 12 5.251 10.321 5.251 8.25 C 5.251 6.179 6.93 4.5 9.001 4.5 C 11.072 4.5 12.751 6.179 12.751 8.25 C 12.751 10.321 11.072 12 9.001 12 C 11.542 11.999 13.868 13.426 15.02 15.691 C 17.79 13.198 18.738 9.256 17.403 5.777 C 16.069 2.297 12.728 0 9.001 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="15.69187501654227px" id="ZqEqlBeTd" transform="translate(2.999 3)" width="18.00079583996478px"/><path d="M 0 3.694 C 1.151 1.428 3.477 0 6.019 0 C 8.561 0 10.887 1.428 12.037 3.694" fill="transparent" height="3.6943252075032547px" id="gGSVCm5lV" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(5.981 14.997)" width="12.037499999999994px"/><path d="M 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 Z" fill="transparent" height="18px" id="ZwB0TRUBZ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill="transparent" height="7.5px" id="QLPFV7G5_" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 7.5)" width="7.5px"/></svg>';
var getProps3 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component3 = /* @__PURE__ */ React5.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps3(props);
  const href = useSVGTemplate3("159041337", svg3);
  return /* @__PURE__ */ _jsx6(SVG3, { ...restProps, className: cx3("framer-C66Lx", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx6("use", { href }) });
});
var css5 = [`.framer-C66Lx { -webkit-mask: ${mask3}; aspect-ratio: 1; display: block; mask: ${mask3}; width: 24px; }`];
var Icon3 = withCSS4(Component3, css5, "framer-C66Lx");
Icon3.displayName = "User Circle";
var c9gjQcKTN_default = Icon3;
addPropertyControls6(Icon3, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType9.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType9.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType9.Number } });

// http-url:https://framerusercontent.com/modules/pBcF8zFyeAAHWtpx9RgD/HQvhe8FTpVKst3KbWZMt/Zc7yuvel2.js
import { fontStore as fontStore4 } from "./_framer-runtime.js";
fontStore4.loadFonts(["Inter-SemiBold", "Inter-Bold", "Inter-BoldItalic", "Inter-SemiBoldItalic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2", weight: "600" }] }];
var css6 = [`.framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.01em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className3 = "framer-Q5rIB";

// http-url:https://framerusercontent.com/modules/khRCPAPL0LzP8oLtIiV6/MsCpDIc6RXJtpIW0cVkk/g7J7gu__d.js
var cycleOrder = ["jyERD9d9K", "do5z4yBX8", "DMeQ_hlx6"];
var serializationHash = "framer-iIKUf";
var variantClassNames = { DMeQ_hlx6: "framer-v-vxqflv", do5z4yBX8: "framer-v-13i2z05", jyERD9d9K: "framer-v-zzrkrz" };
function addPropertyOverrides(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition1 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var Transition = ({ value, children }) => {
  const config = React6.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React6.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx7(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Orange Icon": "DMeQ_hlx6", Black: "jyERD9d9K", Orange: "do5z4yBX8" };
var Variants = motion4.create(React6.Fragment);
var getProps4 = ({ height, icon, iconVisibility, id, sectionName, width, ...props }) => {
  return { ...props, API6S1HgV: sectionName ?? props.API6S1HgV ?? "Experience", UMvm8j5lw: icon ?? props.UMvm8j5lw ?? c9gjQcKTN_default, variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "jyERD9d9K", zGgPM2IQT: iconVisibility ?? props.zGgPM2IQT ?? true };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component4 = /* @__PURE__ */ React6.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React6.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className4, layoutId, variant, zGgPM2IQT, UMvm8j5lw, API6S1HgV, ...restProps } = getProps4(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "jyERD9d9K", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className3];
  const scopingClassNames = cx4(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx7(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx7(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx7(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs2(motion4.div, { ...restProps, ...gestureHandlers, className: cx4(scopingClassNames, "framer-zzrkrz", className4, classNames), "data-framer-name": "Black", layoutDependency, layoutId: "VideoPageBody__jyERD9d9K", ref: refBinding, style: { ...style }, ...addPropertyOverrides({ DMeQ_hlx6: { "data-framer-name": "Orange Icon" }, do5z4yBX8: { "data-framer-name": "Orange" } }, baseVariant, gestureVariant), children: [zGgPM2IQT !== false && /* @__PURE__ */ _jsx7(Instance, { animated: true, className: "framer-ur1hoa", Component: UMvm8j5lw, layoutDependency, layoutId: "VideoPageBody__UIBPccmA6", style: { "--1m6trwb": 0.3, "--21h8s6": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--pgex8v": 1.5 }, variants: { DMeQ_hlx6: { "--21h8s6": "var(--3yj32t, rgb(142.8, 28.05, 244.79999999999998))" }, do5z4yBX8: { "--21h8s6": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } } }), /* @__PURE__ */ _jsx7(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx7(React6.Fragment, { children: /* @__PURE__ */ _jsx7(motion4.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "Text" }) }), className: "framer-6wxx5n", "data-framer-name": "section-name", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__smKkKrOjg", style: { "--extracted-r6o4lv": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: API6S1HgV, variants: { do5z4yBX8: { "--extracted-r6o4lv": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ do5z4yBX8: { children: /* @__PURE__ */ _jsx7(React6.Fragment, { children: /* @__PURE__ */ _jsx7(motion4.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494)))" }, children: "Text" }) }) } }, baseVariant, gestureVariant) })] }) }) }) });
});
var css7 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-iIKUf.framer-2yrihk, .framer-iIKUf .framer-2yrihk { display: block; }", ".framer-iIKUf.framer-zzrkrz { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }", ".framer-iIKUf .framer-ur1hoa { flex: none; height: var(--framer-aspect-ratio-supported, 24px); position: relative; width: 24px; }", ".framer-iIKUf .framer-6wxx5n { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", "@supports (color: color(display-p3 1 1 1)) { .framer-iIKUf { --3yj32t: color(display-p3 0.5104277129727822 0.15447154471544713 0.926829268292683); } }", ...css6];
var Framerg7J7gu__d = withCSS5(Component4, css7, "framer-iIKUf");
var g7J7gu_d_default = Framerg7J7gu__d;
Framerg7J7gu__d.displayName = "Tag";
Framerg7J7gu__d.defaultProps = { height: 25.5, width: 113.5 };
addPropertyControls7(Framerg7J7gu__d, { variant: { options: ["jyERD9d9K", "do5z4yBX8", "DMeQ_hlx6"], optionTitles: ["Black", "Orange", "Orange Icon"], title: "Variant", type: ControlType10.Enum }, zGgPM2IQT: { defaultValue: true, title: "Icon Visibility", type: ControlType10.Boolean }, onzGgPM2IQTChange: { changes: "zGgPM2IQT", type: ControlType10.ChangeHandler }, UMvm8j5lw: { defaultValue: { identifier: "module:EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js:default", moduleId: "EubP0m9UZxWvAnUpaqn7" }, setModuleId: "omX0gWFPqDwhaiWwf6ab", title: "Icon", type: ControlType10.VectorSetItem }, API6S1HgV: { defaultValue: "Experience", displayTextArea: false, title: "Section-Name", type: ControlType10.String }, onAPI6S1HgVChange: { changes: "API6S1HgV", type: ControlType10.ChangeHandler } });
addFonts(Framerg7J7gu__d, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle(fonts3)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/o28TB8ynICMCcRtIsPA4/oBhga4yTVSwUp4H9sHOz/yTNHlzOjN.js
var TagFonts = getFonts(g7J7gu_d_default);
var TextRevealFonts = getFonts(TextReveal);
var MotionDivWithFX = withFX(motion5.div);
var YouTubeFonts = getFonts(Youtube);
var SmoothScrollFonts = getFonts(SmoothScroll_Prod_default);
var cycleOrder2 = ["tTAkcU5NW", "O19R1Eyh_", "pcI1bCjgn"];
var serializationHash2 = "framer-rMp5D";
var variantClassNames2 = { O19R1Eyh_: "framer-v-1p10bu5", pcI1bCjgn: "framer-v-1nmpazk", tTAkcU5NW: "framer-v-g9ak4b" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition12 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var transformTemplate1 = (_, t) => `translateY(-50%) ${t}`;
var transformTemplate2 = (_, t) => `translateX(-50%) ${t}`;
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var Transition2 = ({ value, children }) => {
  const config = React7.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React7.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx8(MotionConfigContext2.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { Desktop: "tTAkcU5NW", Phone: "pcI1bCjgn", Tablet: "O19R1Eyh_" };
var Variants2 = motion5.create(React7.Fragment);
var getProps5 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "tTAkcU5NW" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component5 = /* @__PURE__ */ React7.forwardRef(function(props, ref) {
  const fallbackRef = useRef6(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React7.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className4, layoutId, variant, ...restProps } = getProps5(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ cycleOrder: cycleOrder2, defaultVariant: "tTAkcU5NW", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const sharedStyleClassNames = [className, className2];
  const scopingClassNames = cx5(serializationHash2, ...sharedStyleClassNames);
  const isDisplayed = () => {
    if (baseVariant === "pcI1bCjgn")
      return false;
    return true;
  };
  const isDisplayed1 = () => {
    if (baseVariant === "O19R1Eyh_")
      return false;
    return true;
  };
  const isDisplayed2 = () => {
    if (baseVariant === "pcI1bCjgn")
      return true;
    return false;
  };
  return /* @__PURE__ */ _jsx8(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx8(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx8(Transition2, { value: transition12, children: /* @__PURE__ */ _jsxs3(motion5.div, { ...restProps, ...gestureHandlers, className: cx5(scopingClassNames, "framer-g9ak4b", className4, classNames), "data-framer-name": "Desktop", layoutDependency, layoutId: "VideoPageBody__tTAkcU5NW", ref: refBinding, style: { ...style }, ...addPropertyOverrides2({ O19R1Eyh_: { "data-framer-name": "Tablet" }, pcI1bCjgn: { "data-framer-name": "Phone" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsxs3(motion5.main, { className: "framer-7bf7z7", "data-framer-name": "Main", layoutDependency, layoutId: "VideoPageBody__xnriwJ6mi", style: { backgroundColor: "var(--token-5cdc0040-1d0b-4c69-ad0d-73850e0a81cc, rgb(245, 245, 245))" }, children: [/* @__PURE__ */ _jsxs3(motion5.section, { className: "framer-pt5ec1", "data-framer-name": "Section_Hero", layoutDependency, layoutId: "VideoPageBody__vXNf3m3pA", children: [/* @__PURE__ */ _jsx8(motion5.div, { className: "framer-ffzww8", "data-framer-name": "nav-start", "data-nosnippet": true, layoutDependency, layoutId: "VideoPageBody__ls6v_Tqba" }), /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-50k4v3", "data-framer-name": "nav-scroll", "data-nosnippet": true, layoutDependency, layoutId: "VideoPageBody__UJtNdznf2" }), /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-ei6mmr", "data-framer-name": "main_wrapper", layoutDependency, layoutId: "VideoPageBody__oJS5QRuRs", children: isDisplayed() && /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-1hmdz35", "data-framer-name": "top-stack", layoutDependency, layoutId: "VideoPageBody__ndH6QACV_", children: /* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-nboz8e", "data-framer-name": "bottom-stack", layoutDependency, layoutId: "VideoPageBody__NH9eYqb1m", children: [/* @__PURE__ */ _jsx8(motion5.div, { className: "framer-ssgljs", "data-framer-name": "Helper", layoutDependency, layoutId: "VideoPageBody__RzkavDxKA", style: { opacity: 0 } }), /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-10ew4qf", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "VideoPageBody__Daw8D5czB" })] }) }) }), /* @__PURE__ */ _jsx8(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 2016, intrinsicWidth: 1512, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + -763), pixelHeight: 4032, pixelWidth: 3024, sizes: "1885.5px", src: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032", srcSet: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=1024&width=3024&height=4032 768w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=2048&width=3024&height=4032 1536w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032 3024w" }, className: "framer-72u57t", "data-framer-name": "IMG 8559", layoutDependency, layoutId: "VideoPageBody__cMXm_UjU3", ...addPropertyOverrides2({ O19R1Eyh_: { background: { alt: "", fit: "fill", intrinsicHeight: 2016, intrinsicWidth: 1512, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + -763), pixelHeight: 4032, pixelWidth: 3024, sizes: "1831.5px", src: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032", srcSet: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=1024&width=3024&height=4032 768w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=2048&width=3024&height=4032 1536w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032 3024w" } }, pcI1bCjgn: { background: { alt: "", fit: "fill", intrinsicHeight: 2016, intrinsicWidth: 1512, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + -139), pixelHeight: 4032, pixelWidth: 3024, sizes: "766.5px", src: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032", srcSet: "https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=1024&width=3024&height=4032 768w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?scale-down-to=2048&width=3024&height=4032 1536w,https://framerusercontent.com/images/GwuEY7az6imGvSWkZRztjOBLwY8.jpg?width=3024&height=4032 3024w" } } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-f5ivj3", "data-framer-name": "Dark-Overlay", layoutDependency, layoutId: "VideoPageBody__cNPcmlb1H", style: { background: "radial-gradient(50% 50% at 50% 50%, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0.5) 100%)" }, children: [/* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { dir: "auto", style: { "--font-selector": "SW50ZXItU2VtaUJvbGQ=", "--framer-font-size": "139px", "--framer-font-weight": "600", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Video" }) }), className: "framer-7mqlye", fonts: ["Inter-SemiBold"], layoutDependency, layoutId: "VideoPageBody__fcbBFCgAs", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, transformTemplate: transformTemplate1, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ pcI1bCjgn: { children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { dir: "auto", style: { "--font-selector": "SW50ZXItU2VtaUJvbGQ=", "--framer-font-size": "107px", "--framer-font-weight": "600", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Video" }) }), transformTemplate: transformTemplate2 } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-open-type-features": "'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on", "--framer-font-size": "34px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.04em", "--framer-line-height": "1.3em", "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, rgba(255, 255, 255, 0.5))" }, children: "Since 13 years old" }) }), className: "framer-35fdxb", fonts: ["Inter-Medium"], layoutDependency, layoutId: "VideoPageBody__KOktVU8zo", style: { "--extracted-r6o4lv": "rgba(255, 255, 255, 0.5)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ pcI1bCjgn: { children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-open-type-features": "'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on", "--framer-font-size": "31px", "--framer-font-weight": "500", "--framer-letter-spacing": "-0.03em", "--framer-line-height": "1.4em", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgba(255, 255, 255, 0.5))" }, children: "Since 13 years old" }) }) } }, baseVariant, gestureVariant) })] })] }), /* @__PURE__ */ _jsxs3(motion5.section, { className: "framer-4x35as", "data-framer-name": "Section_News", layoutDependency, layoutId: "VideoPageBody__ZdidhfFwy", style: { backgroundColor: "var(--token-5cdc0040-1d0b-4c69-ad0d-73850e0a81cc, rgb(245, 245, 245))" }, children: [/* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-1b8jywo", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "VideoPageBody__rDXfh1CvG", transformTemplate: transformTemplate2, ...addPropertyOverrides2({ pcI1bCjgn: { transformTemplate: void 0 } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { height: 25, width: "373.3333px", y: (componentViewport?.y || 0) + 0 + 0 + 0 + 981 + 94.5 + 0 + 0, ...addPropertyOverrides2({ O19R1Eyh_: { width: "190.5px", y: (componentViewport?.y || 0) + 0 + 0 + 0 + 909 + 24.5 + 0 + 0 }, pcI1bCjgn: { width: void 0, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 884 + 45 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-6dzl5u-container", layoutDependency, layoutId: "VideoPageBody__MGHTSom6h-container", nodeId: "MGHTSom6h", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(g7J7gu_d_default, { API6S1HgV: "About Me", height: "100%", id: "MGHTSom6h", layoutId: "VideoPageBody__MGHTSom6h", UMvm8j5lw: UvPxI2Cnv_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), /* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-1219469", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "VideoPageBody__YCBazQOQG", children: [/* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-1c0f1cm-container", "data-code-component-plugin-id": "84d4c1", isAuthoredByUser: true, layoutDependency, layoutId: "VideoPageBody__CmKZG302g-container", nodeId: "CmKZG302g", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(TextReveal, { baseColor: "var(--token-31730210-9df1-4437-b460-7850e2d7c080, rgb(212, 212, 212))", fitText: false, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "48px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 800, height: "100%", id: "CmKZG302g", initialBlur: 0, layoutId: "VideoPageBody__CmKZG302g", maxFontSize: 100, minFontSize: 32, revealColor: "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", style: { width: "100%" }, tag: "h2", text: "I have been interested in the world of video editing since the ripe age of 13.", width: "100%", ...addPropertyOverrides2({ O19R1Eyh_: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "36px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" } }, pcI1bCjgn: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "28px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 600 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "I love observing how video and sound come together to tell a story. In the years I've been editing videos I've learned to properly color grade, make correct use of sound effects, achieve high-quality visuals, and utilize hooks to quickly retain viewers' attention." }) }), className: "framer-bi49i8", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__pHxRJlZeV", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] })] }), /* @__PURE__ */ _jsxs3(MotionDivWithFX, { __framer__adjustPosition: false, __framer__offset: 0, __framer__parallaxTransformEnabled: true, __framer__speed: 98, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1o4v19j", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "VideoPageBody__jVu69x1d1", transformTemplate: transformTemplate2, ...addPropertyOverrides2({ O19R1Eyh_: { transformTemplate: void 0 }, pcI1bCjgn: { __framer__parallaxTransformEnabled: void 0, transformTemplate: void 0 } }, baseVariant, gestureVariant), children: [isDisplayed1() && /* @__PURE__ */ _jsx8(ComponentViewportProvider, { height: 25, width: "373.3333px", y: (componentViewport?.y || 0) + 0 + 0 + 0 + 981 + 551 + 0 + 0, ...addPropertyOverrides2({ pcI1bCjgn: { width: void 0, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 884 + 551 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-r4s5wg-container", layoutDependency, layoutId: "VideoPageBody__eR6airTOH-container", nodeId: "eR6airTOH", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(g7J7gu_d_default, { API6S1HgV: "Videos", height: "100%", id: "eR6airTOH", layoutId: "VideoPageBody__eR6airTOH", UMvm8j5lw: nhE5uzhxF_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), isDisplayed() && /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-l7sl28", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "VideoPageBody__mkelEcrBg", children: /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-uc4vch", "data-framer-name": "top-stack", layoutDependency, layoutId: "VideoPageBody__fPUxUc3_7", children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.h1, { className: "framer-styles-preset-1r1zfus", "data-styles-preset": "rcuh1bN8e", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-gdpscs, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "For example." }) }), className: "framer-jhexwg", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__mBVyEqGz7", style: { "--extracted-gdpscs": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides2({ O19R1Eyh_: { children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.h1, { className: "framer-styles-preset-1r1zfus", "data-styles-preset": "rcuh1bN8e", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-gdpscs, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "For example." }) }) } }, baseVariant, gestureVariant) }) }) })] }), isDisplayed2() && /* @__PURE__ */ _jsx8(MotionDivWithFX, { __framer__adjustPosition: false, __framer__offset: 0, __framer__parallaxTransformEnabled: true, __framer__speed: 98, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-qeffme", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "VideoPageBody__R_C53LnDT", children: /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-nppvva", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "VideoPageBody__zX7uNNN91", children: /* @__PURE__ */ _jsx8(motion5.div, { className: "framer-11vhr4d", "data-framer-name": "top-stack", layoutDependency, layoutId: "VideoPageBody__FhSVjFYHx", children: /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.h1, { className: "framer-styles-preset-1r1zfus", "data-styles-preset": "rcuh1bN8e", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-gdpscs, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "For example." }) }), className: "framer-1mfjx18", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__RBBPiY4GD", style: { "--extracted-gdpscs": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }) }) }) })] }), /* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-tomg05", layoutDependency, layoutId: "VideoPageBody__UlJX1lFUv", style: { backgroundColor: "rgba(255, 255, 255, 0)" }, children: [isDisplayed() && /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-gfar5c-container", isModuleExternal: true, layoutDependency, layoutId: "VideoPageBody__gXQhcduyC-container", nodeId: "gXQhcduyC", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(Youtube, { borderRadius: 30, bottomLeftRadius: 30, bottomRightRadius: 30, boxShadow: "0px 17px 27px 0px rgba(0, 0, 0, 0.43)", height: "100%", id: "gXQhcduyC", isMixedBorderRadius: false, isRed: false, layoutId: "VideoPageBody__gXQhcduyC", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 30, topRightRadius: 30, url: "https://youtu.be/zAQAlOwW9-o", width: "100%" }) }) }), isDisplayed() && /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "Here's a vlog I edited of myself in a school trip to Berlin." }) }), className: "framer-xsytvw", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__wMp2XFoW9", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), isDisplayed2() && /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "Here's a vlog I edited of myself in a school trip to Berlin." }) }), className: "framer-1adklue", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__nA0M1YC9K", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), isDisplayed2() && /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-12axagc-container", isModuleExternal: true, layoutDependency, layoutId: "VideoPageBody__TWgnsG1BP-container", nodeId: "TWgnsG1BP", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(Youtube, { borderRadius: 15, bottomLeftRadius: 15, bottomRightRadius: 15, boxShadow: "0px 17px 27px 0px rgba(0, 0, 0, 0.43)", height: "100%", id: "TWgnsG1BP", isMixedBorderRadius: false, isRed: false, layoutId: "VideoPageBody__TWgnsG1BP", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 15, topRightRadius: 15, url: "https://youtu.be/zAQAlOwW9-o", width: "100%" }) }) })] }), /* @__PURE__ */ _jsxs3(motion5.div, { className: "framer-10080l4", layoutDependency, layoutId: "VideoPageBody__oZ7Z1Vdqq", style: { backgroundColor: "rgba(255, 255, 255, 0)" }, children: [isDisplayed() && /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-1fhu8o2-container", isModuleExternal: true, layoutDependency, layoutId: "VideoPageBody__SEkjb5QIa-container", nodeId: "SEkjb5QIa", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(Youtube, { borderRadius: 30, bottomLeftRadius: 30, bottomRightRadius: 30, boxShadow: "0px 17px 27px 0px rgba(0, 0, 0, 0.43)", height: "100%", id: "SEkjb5QIa", isMixedBorderRadius: false, isRed: false, layoutId: "VideoPageBody__SEkjb5QIa", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 30, topRightRadius: 30, url: "https://youtu.be/ZrgAtoqIw5g", width: "100%" }) }) }), isDisplayed() && /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "This is another vlog I edited about my trip to Italy." }) }), className: "framer-zwu10k", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__DyHy_9WIe", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), isDisplayed2() && /* @__PURE__ */ _jsx8(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx8(React7.Fragment, { children: /* @__PURE__ */ _jsx8(motion5.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "This is another vlog I edited about my trip to Italy." }) }), className: "framer-tmre5j", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "VideoPageBody__ZsrXHswp6", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), isDisplayed2() && /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-nwip6i-container", isModuleExternal: true, layoutDependency, layoutId: "VideoPageBody__G_3I2z94Y-container", nodeId: "G_3I2z94Y", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(Youtube, { borderRadius: 15, bottomLeftRadius: 15, bottomRightRadius: 15, boxShadow: "0px 17px 27px 0px rgba(0, 0, 0, 0.43)", height: "100%", id: "G_3I2z94Y", isMixedBorderRadius: false, isRed: false, layoutId: "VideoPageBody__G_3I2z94Y", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 15, topRightRadius: 15, url: "https://youtu.be/ZrgAtoqIw5g", width: "100%" }) }) })] })] }), /* @__PURE__ */ _jsx8(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx8(SmartComponentScopedContainer, { className: "framer-pjvhzp-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "VideoPageBody__I4u0kWSvD-container", nodeId: "I4u0kWSvD", rendersWithMotion: true, scopeId: "yTNHlzOjN", children: /* @__PURE__ */ _jsx8(SmoothScroll_Prod_default, { height: "100%", id: "I4u0kWSvD", intensity: 10, layoutId: "VideoPageBody__I4u0kWSvD", width: "100%" }) }) })] }) }) }) });
});
var css8 = [".framer-rMp5D.framer-14900kc, .framer-rMp5D .framer-14900kc { display: block; }", ".framer-rMp5D.framer-g9ak4b { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-7bf7z7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 3805px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-pt5ec1 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; max-width: 1520px; overflow: hidden; padding: 0px; position: relative; width: 100%; z-index: 4; }", ".framer-rMp5D .framer-ffzww8 { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; z-index: 1; }", ".framer-rMp5D .framer-50k4v3 { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 220px; z-index: 1; }", ".framer-rMp5D .framer-ei6mmr { align-content: flex-end; align-items: flex-end; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1520px; overflow: hidden; padding: 0px 40px 80px 40px; position: relative; width: 1px; z-index: 2; }", ".framer-rMp5D .framer-1hmdz35 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-nboz8e { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-ssgljs { flex: 1 0 0px; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1px; }", ".framer-rMp5D .framer-10ew4qf { align-content: flex-start; align-items: flex-start; display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: center; min-height: 70px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }", ".framer-rMp5D .framer-72u57t { aspect-ratio: 0.75 / 1; bottom: -770px; flex: none; left: -8px; overflow: visible; position: absolute; top: -763px; width: auto; z-index: 1; }", ".framer-rMp5D .framer-f5ivj3 { flex: none; height: 981px; overflow: hidden; position: relative; width: 1953px; z-index: 1; }", ".framer-rMp5D .framer-7mqlye { flex: none; height: auto; left: 424px; position: absolute; top: 53%; white-space: pre; width: auto; }", ".framer-rMp5D .framer-35fdxb { bottom: 356px; flex: none; height: 35px; left: 461px; position: absolute; white-space: pre-wrap; width: 316px; word-break: break-word; word-wrap: break-word; }", ".framer-rMp5D .framer-4x35as { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 715px; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 3; }", ".framer-rMp5D .framer-1b8jywo { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; left: 50%; overflow: hidden; padding: 0px; position: absolute; top: 95px; width: 1120px; z-index: 1; }", ".framer-rMp5D .framer-6dzl5u-container, .framer-rMp5D .framer-r4s5wg-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }", ".framer-rMp5D .framer-1219469 { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px 40px 0px 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-1c0f1cm-container { flex: none; height: auto; position: relative; width: 100%; }", ".framer-rMp5D .framer-bi49i8 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }", ".framer-rMp5D .framer-1o4v19j { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; left: 50%; overflow: visible; padding: 0px; position: absolute; top: 551px; width: 1120px; z-index: 1; }", ".framer-rMp5D .framer-l7sl28 { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-uc4vch { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 9px 0px 9px 0px; position: relative; width: 100%; }", ".framer-rMp5D .framer-jhexwg { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 840px; word-break: break-word; word-wrap: break-word; }", ".framer-rMp5D .framer-qeffme { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: 125px; justify-content: center; left: calc(50.25641025641028% - 357px / 2); overflow: visible; padding: 0px; position: absolute; top: 440px; width: 357px; z-index: 1; }", ".framer-rMp5D .framer-nppvva { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: 53px; justify-content: flex-start; left: 0px; max-width: 958px; overflow: hidden; padding: 0px; position: absolute; right: -1px; top: 58px; z-index: 1; }", ".framer-rMp5D .framer-11vhr4d { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 75px; justify-content: center; left: -2px; overflow: hidden; padding: 9px 0px 9px 0px; position: absolute; top: 4px; width: 352px; z-index: 1; }", ".framer-rMp5D .framer-1mfjx18 { flex: none; height: auto; left: 10px; position: absolute; top: -5px; white-space: pre-wrap; width: 341px; word-break: break-word; word-wrap: break-word; z-index: 1; }", ".framer-rMp5D .framer-tomg05, .framer-rMp5D .framer-10080l4 { flex: none; height: 754px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 1200px; }", ".framer-rMp5D .framer-gfar5c-container { flex: none; height: 619px; left: calc(50.00000000000002% - 1100px / 2); position: absolute; top: calc(51.30434782608698% - 619px / 2); width: 1100px; }", ".framer-rMp5D .framer-xsytvw, .framer-rMp5D .framer-zwu10k { flex: none; height: 45px; left: calc(45.83333333333336% - 73.16666666666667% / 2); position: absolute; top: 35px; white-space: pre-wrap; width: 73%; word-break: break-word; word-wrap: break-word; }", ".framer-rMp5D .framer-1adklue, .framer-rMp5D .framer-tmre5j { flex: none; height: 45px; left: calc(51.2820512820513% - 348px / 2); position: absolute; top: 13px; white-space: pre-wrap; width: 348px; word-break: break-word; word-wrap: break-word; z-index: 1; }", ".framer-rMp5D .framer-12axagc-container, .framer-rMp5D .framer-nwip6i-container { flex: none; height: 192px; left: calc(50.00000000000002% - 342px / 2); position: absolute; top: 69px; width: 342px; z-index: 1; }", ".framer-rMp5D .framer-1fhu8o2-container { flex: none; height: 619px; left: calc(50.00000000000002% - 1100px / 2); position: absolute; top: calc(51.32625994694963% - 619px / 2); width: 1100px; }", ".framer-rMp5D .framer-pjvhzp-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-rMp5D.framer-v-1p10bu5.framer-g9ak4b { width: 100%; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-7bf7z7 { height: 2955px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-ffzww8, .framer-rMp5D.framer-v-1nmpazk .framer-pt5ec1 { order: 0; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-50k4v3 { order: 1; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-ei6mmr { order: 2; padding: 0px 24px 0px 24px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-72u57t { left: -123px; order: 3; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-f5ivj3 { height: 909px; order: 4; width: 995px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-7mqlye { left: 150px; top: 54%; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-35fdxb { bottom: 322px; left: 187px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-4x35as { height: 697px; width: 810px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-1b8jywo { grid-template-columns: repeat(4, minmax(1px, 1fr)); top: 25px; width: 762px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-1219469 { gap: 48px; grid-column: span 3; padding: 0px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-bi49i8 { width: 72%; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-1o4v19j { bottom: 98px; grid-template-columns: repeat(4, minmax(1px, 1fr)); left: unset; min-height: 220px; right: -64px; top: unset; width: 701px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-l7sl28 { gap: 48px; height: 105px; left: 0px; position: absolute; top: calc(50.00000000000002% - 105px / 2); width: 470px; z-index: 1; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-uc4vch { height: 75px; left: calc(50.053248136315254% - 475.5px / 2); padding: 9px 0px 9px 0px; position: absolute; top: calc(49.36708860759496% - 75px / 2); width: 476px; z-index: 1; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-jhexwg { position: absolute; right: -9px; top: -5px; width: 475px; z-index: 1; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-tomg05 { height: 544px; width: 810px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-gfar5c-container, .framer-rMp5D.framer-v-1p10bu5 .framer-1fhu8o2-container { height: 403px; left: calc(50.00000000000002% - 716px / 2); top: 81px; width: 716px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-xsytvw { left: calc(46.79012345679014% - 79.13580246913581% / 2); width: 79%; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-10080l4 { height: 545px; width: 810px; }", ".framer-rMp5D.framer-v-1p10bu5 .framer-zwu10k { left: calc(49.25925925925928% - 84.19753086419753% / 2); top: 20px; width: 84%; }", ".framer-rMp5D.framer-v-1nmpazk.framer-g9ak4b { width: 100%; }", ".framer-rMp5D.framer-v-1nmpazk .framer-7bf7z7 { height: 2326px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-50k4v3 { top: 160px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-ei6mmr { gap: 48px; min-height: 760px; padding: 240px 16px 0px 16px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-72u57t { bottom: 1px; left: -176px; top: -139px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-f5ivj3 { height: 884px; width: 452px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-7mqlye { bottom: 229px; left: 46%; top: unset; }", ".framer-rMp5D.framer-v-1nmpazk .framer-35fdxb { bottom: 199px; height: unset; left: -5px; right: 34px; top: 643px; width: unset; }", ".framer-rMp5D.framer-v-1nmpazk .framer-4x35as { height: 596px; order: 1; }", ".framer-rMp5D.framer-v-1nmpazk .framer-1b8jywo { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 48px; height: 443px; justify-content: flex-start; left: 25px; right: 24px; top: 45px; width: unset; }", ".framer-rMp5D.framer-v-1nmpazk .framer-6dzl5u-container, .framer-rMp5D.framer-v-1nmpazk .framer-r4s5wg-container { align-self: unset; width: auto; }", ".framer-rMp5D.framer-v-1nmpazk .framer-1219469 { align-self: unset; gap: 27px; padding: 19px 0px 19px 0px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-bi49i8 { width: 80%; }", ".framer-rMp5D.framer-v-1nmpazk .framer-1o4v19j { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; justify-content: flex-start; left: -885px; width: 440px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-tomg05 { height: 327px; order: 2; width: 390px; }", ".framer-rMp5D.framer-v-1nmpazk .framer-10080l4 { height: 327px; order: 3; width: 390px; }", ...css3, ...css4];
var FrameryTNHlzOjN = withCSS6(Component5, css8, "framer-rMp5D");
var yTNHlzOjN_default = FrameryTNHlzOjN;
FrameryTNHlzOjN.displayName = "Video Page Body";
FrameryTNHlzOjN.defaultProps = { height: 200, width: 1200 };
addPropertyControls8(FrameryTNHlzOjN, { variant: { options: ["tTAkcU5NW", "O19R1Eyh_", "pcI1bCjgn"], optionTitles: ["Desktop", "Tablet", "Phone"], title: "Variant", type: ControlType11.Enum } });
addFonts2(FrameryTNHlzOjN, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...TagFonts, ...TextRevealFonts, ...YouTubeFonts, ...SmoothScrollFonts, ...getFontsFromSharedStyle2(fonts), ...getFontsFromSharedStyle2(fonts2)], { supportsExplicitInterCodegen: true });
FrameryTNHlzOjN.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader(g7J7gu_d_default, {}, context)]);
} };
var __FramerMetadata__ = { "exports": { "default": { "type": "reactComponent", "name": "FrameryTNHlzOjN", "slots": [], "annotations": { "framerDisplayContentsDiv": "false", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"O19R1Eyh_":{"layout":["fixed","auto"]},"pcI1bCjgn":{"layout":["fixed","auto"]}}}', "framerColorSyntax": "true", "framerIntrinsicHeight": "200", "framerComponentViewportWidth": "true", "framerAutoSizeImages": "true", "framerContractVersion": "1", "framerIntrinsicWidth": "1200", "framerImmutableVariables": "true" } }, "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  yTNHlzOjN_default as default
};
