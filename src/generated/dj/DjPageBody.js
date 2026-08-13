var __dai_window=typeof window!=="undefined"?window:undefined;var __dai_navigator=typeof __dai_window!=="undefined"?navigator:undefined;

// http-url:https://framerusercontent.com/modules/UJ9QZmmvQ0LMUoZCBenB/FOKtRXtf4HJtRmRys2P9/OGWL3He7k.js
import { jsx as _jsx11, jsxs as _jsxs3, Fragment as _Fragment2 } from "react/jsx-runtime";
import { addFonts as addFonts2, addPropertyControls as addPropertyControls11, ComponentViewportProvider, ControlType as ControlType14, cx as cx8, Floating, forwardLoader, getFonts, getFontsFromSharedStyle as getFontsFromSharedStyle2, getLoadingLazyAtYPosition, Image as Image1, Link, RichText as RichText2, SmartComponentScopedContainer, SVG as SVG7, useActiveVariantCallback, useComponentViewport as useComponentViewport2, useLocaleInfo as useLocaleInfo2, useOverlayState, useVariantState as useVariantState2, withCSS as withCSS9, withFX } from "./_framer-runtime.js";
import { AnimatePresence, LayoutGroup as LayoutGroup2, motion as motion8, MotionConfigContext as MotionConfigContext2 } from "framer-motion";
import * as React10 from "react";
import { useRef as useRef7 } from "react";

// http-url:https://framerusercontent.com/modules/1ssMJhMNDycTsXuT4vuA/1FWbLvhzrSihdcUqIyIb/OFYXFrstg.js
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
var svg = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="7.5px" id="F_TEZXn6X" transform="translate(4.5 13.5)" width="7.5px"/><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill="transparent" height="7.5px" id="Xd4bSHH6Y" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(4.5 13.5)" width="7.5px"/><path d="M 0 13.5 L 0 0 L 7.5 2.25 L 7.5 6.75 L 0 4.5" fill="transparent" height="13.5px" id="Nr0IJNmLG" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(12 3.75)" width="7.5px"/></svg>';
var getProps = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component = /* @__PURE__ */ React.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps(props);
  const href = useSVGTemplate("3503545113", svg);
  return /* @__PURE__ */ _jsx(SVG, { ...restProps, className: cx("framer-cdezE", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx("use", { href }) });
});
var css = [`.framer-cdezE { -webkit-mask: ${mask}; aspect-ratio: 1; display: block; mask: ${mask}; width: 24px; }`];
var Icon = withCSS(Component, css, "framer-cdezE");
Icon.displayName = "Music Note";
var OFYXFrstg_default = Icon;
addPropertyControls(Icon, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType.Number } });

// http-url:https://framerusercontent.com/modules/20NBYhBUbuESvZodTX7w/cySp6j3Lsq2oBLYVQki3/IR15KhkfN.js
import { jsx as _jsx2 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls2, ControlType as ControlType2, cx as cx2, motion as motion2, withCSS as withCSS2 } from "./_framer-runtime.js";
import * as React2 from "react";
import { forwardRef as forwardRef4 } from "react";
var mask2 = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 6 9.75 L 8.25 12 L 12 6.75 M 18 9 C 18 10.268 17.37 11.389 16.407 12.068 C 16.608 13.229 16.26 14.467 15.364 15.364 C 14.467 16.261 13.229 16.608 12.068 16.407 C 11.389 17.37 10.268 18 9 18 C 7.732 18 6.611 17.37 5.932 16.407 C 4.771 16.609 3.533 16.261 2.636 15.364 C 1.739 14.467 1.391 13.229 1.593 12.068 C 0.629 11.389 0 10.268 0 9 C 0 7.732 0.629 6.611 1.593 5.932 C 1.391 4.771 1.739 3.533 2.636 2.636 C 3.533 1.739 4.771 1.392 5.932 1.593 C 6.611 0.63 7.732 0 9 0 C 10.268 0 11.389 0.63 12.068 1.593 C 13.229 1.391 14.467 1.739 15.364 2.636 C 16.261 3.533 16.609 4.771 16.407 5.932 C 17.371 6.611 18 7.732 18 9 Z" fill="transparent" height="18px" id="pJGN_aTc7" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(3 3)" width="18px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`;
var SVG2 = /* @__PURE__ */ forwardRef4((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx2(motion2.div, { ...rest, layoutId, ref }) : /* @__PURE__ */ _jsx2("div", { ...rest, ref });
});
var getProps2 = ({ height, id, stroke, width, ...props }) => {
  return { ...props, YmfIrZ3Ez: stroke ?? props.YmfIrZ3Ez ?? "rgb(0, 0, 0)" };
};
var Component2 = /* @__PURE__ */ React2.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, YmfIrZ3Ez, ...restProps } = getProps2(props);
  return /* @__PURE__ */ _jsx2(SVG2, { ...restProps, className: cx2("framer-KsDet", className4), layoutId, ref, style: { "--szd5nr": YmfIrZ3Ez, ...style } });
});
var css2 = [`.framer-KsDet { -webkit-mask: ${mask2}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${mask2}; width: 24px; }`];
var Icon2 = withCSS2(Component2, css2, "framer-KsDet");
Icon2.displayName = "Check Badge";
var IR15KhkfN_default = Icon2;
addPropertyControls2(Icon2, { YmfIrZ3Ez: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Stroke", type: ControlType2.Color } });

// http-url:https://framerusercontent.com/modules/2QGlX864pmL5cxqknTvK/sudwzLB4XBD5Atme8MXS/UvPxI2Cnv.js
import { jsx as _jsx3 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls3, ControlType as ControlType3, cx as cx3, motion as motion3, useSVGTemplate as useSVGTemplate2, withCSS as withCSS3 } from "./_framer-runtime.js";
import * as React3 from "react";
import { forwardRef as forwardRef6 } from "react";
var mask3 = "var(--framer-icon-mask)";
var Base2 = /* @__PURE__ */ forwardRef6(function(props, ref) {
  return /* @__PURE__ */ _jsx3("svg", { ...props, ref, children: props.children });
});
var MotionSVG2 = motion3.create(Base2);
var SVG3 = /* @__PURE__ */ forwardRef6((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx3(MotionSVG2, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx3("svg", { ...rest, ref, children });
});
var svg2 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12px" id="cPTa10O2f" transform="translate(6 3)" width="12px"/><path d="M 0 6 C 0 2.686 2.686 0 6 0 C 9.314 0 12 2.686 12 6 C 12 9.314 9.314 12 6 12 C 2.686 12 0 9.314 0 6 Z" fill="transparent" height="12px" id="K1KJBDfjt" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 3)" width="12px"/><path d="M 0 5.25 C 1.816 2.112 5.114 0 9 0 C 12.886 0 16.184 2.112 18 5.25" fill="transparent" height="5.25px" id="nuzXpJw0A" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 15)" width="18px"/></svg>';
var getProps3 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component3 = /* @__PURE__ */ React3.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps3(props);
  const href = useSVGTemplate2("1327812126", svg2);
  return /* @__PURE__ */ _jsx3(SVG3, { ...restProps, className: cx3("framer-vWtJe", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx3("use", { href }) });
});
var css3 = [`.framer-vWtJe { -webkit-mask: ${mask3}; aspect-ratio: 1; display: block; mask: ${mask3}; width: 24px; }`];
var Icon3 = withCSS3(Component3, css3, "framer-vWtJe");
Icon3.displayName = "User";
var UvPxI2Cnv_default = Icon3;
addPropertyControls3(Icon3, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType3.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType3.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType3.Number } });

// http-url:https://framerusercontent.com/modules/htoQlJZxlvFLr2f66pjZ/38yn9AeDvAX6xzGRQadr/pnZtY_7Aj.js
import { jsx as _jsx4 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls4, ControlType as ControlType4, cx as cx4, motion as motion4, withCSS as withCSS4 } from "./_framer-runtime.js";
import * as React4 from "react";
import { forwardRef as forwardRef8 } from "react";
var mask4 = `url('data:image/svg+xml,<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 19.5 2.25 L 19.5 12.75 C 19.5 13.993 18.493 15 17.25 15 L 2.25 15 C 1.007 15 0 13.993 0 12.75 L 0 2.25 M 19.5 2.25 C 19.5 1.007 18.493 0 17.25 0 L 2.25 0 C 1.007 0 0 1.007 0 2.25 M 19.5 2.25 L 19.5 2.493 C 19.5 3.274 19.095 3.999 18.429 4.409 L 10.929 9.024 C 10.206 9.469 9.294 9.469 8.571 9.024 L 1.071 4.409 C 0.405 3.999 0 3.274 0 2.493 L 0 2.25" fill="transparent" height="15px" id="y4GAn1c_W" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" stroke="var(--szd5nr, black)" transform="translate(2.25 4.5)" width="19.5px"/></svg>') alpha no-repeat center / auto var(--framer-icon-mask-mode, add), var(--framer-icon-mask, none)`;
var SVG4 = /* @__PURE__ */ forwardRef8((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx4(motion4.div, { ...rest, layoutId, ref }) : /* @__PURE__ */ _jsx4("div", { ...rest, ref });
});
var getProps4 = ({ height, id, stroke, width, ...props }) => {
  return { ...props, YmfIrZ3Ez: stroke ?? props.YmfIrZ3Ez ?? "rgb(0, 0, 0)" };
};
var Component4 = /* @__PURE__ */ React4.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, YmfIrZ3Ez, ...restProps } = getProps4(props);
  return /* @__PURE__ */ _jsx4(SVG4, { ...restProps, className: cx4("framer-yracI", className4), layoutId, ref, style: { "--szd5nr": YmfIrZ3Ez, ...style } });
});
var css4 = [`.framer-yracI { -webkit-mask: ${mask4}; aspect-ratio: 1; background-color: var(--szd5nr); mask: ${mask4}; width: 24px; }`];
var Icon4 = withCSS4(Component4, css4, "framer-yracI");
Icon4.displayName = "Envelope";
var pnZtY_7Aj_default = Icon4;
addPropertyControls4(Icon4, { YmfIrZ3Ez: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Stroke", type: ControlType4.Color } });

// http-url:https://framerusercontent.com/modules/NEd4VmDdsxM3StIUbddO/Ef2JVpwhNW0UBYra6TeS/YouTube.js
import { jsx as _jsx5, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useReducer, useState as useState3 } from "react";
import { ControlType as ControlType8, addPropertyControls as addPropertyControls5 } from "./_framer-runtime.js";

// http-url:https://framerusercontent.com/modules/VTUDdizacRHpwbkOamr7/AykinQJbgwl92LvMGZwu/constants.js
import { ControlType as ControlType5 } from "./_framer-runtime.js";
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
    type: ControlType5.EventHandler
  },
  onMouseEnter: {
    type: ControlType5.EventHandler
  },
  onMouseLeave: {
    type: ControlType5.EventHandler
  }
};
var fontSizeOptions = {
  type: ControlType5.Number,
  title: "Font Size",
  min: 2,
  max: 200,
  step: 1,
  displayStepper: true
};
var fontControls = {
  font: {
    type: ControlType5.Boolean,
    title: "Font",
    defaultValue: false,
    disabledTitle: "Default",
    enabledTitle: "Custom"
  },
  fontFamily: {
    type: ControlType5.String,
    title: "Family",
    placeholder: "Inter",
    hidden: ({ font }) => !font
  },
  fontWeight: {
    type: ControlType5.Enum,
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
import * as React5 from "react";

// http-url:https://framerusercontent.com/modules/ETACN5BJyFTSo0VVDJfu/NHRqowOiXkF9UwOzczF7/variantUtils.js
import { ControlType as ControlType6 } from "./_framer-runtime.js";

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
import * as React6 from "react";

// http-url:https://framerusercontent.com/modules/5SM58HxZHxjjv7aLMOgQ/WXz9i6mVki0bBCrKdqB3/propUtils.js
import { useMemo as useMemo3 } from "react";
import { ControlType as ControlType7 } from "./_framer-runtime.js";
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
    type: ControlType7.FusedNumber,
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
    type: ControlType7.FusedNumber,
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

// http-url:https://framerusercontent.com/modules/NEd4VmDdsxM3StIUbddO/Ef2JVpwhNW0UBYra6TeS/YouTube.js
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
    return /* @__PURE__ */ _jsx5(Instructions, {});
  }
  const parsedURL = parseVideoURL(url);
  if (parsedURL === void 0) {
    return /* @__PURE__ */ _jsx5(ErrorMessage, { message: "Invalid Youtube URL." });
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
  }, role: "presentation", children: [showThumbnail && /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx5("link", { rel: "preconnect", href: "https://i.ytimg.com" }), /* @__PURE__ */ _jsx5("img", { decoding: "async", src: getThumbnailURL(videoId, thumbnail), style: { ...videoStyle, objectFit: "cover" } })] }), isPreloading && /* @__PURE__ */ _jsxs(_Fragment, { children: [/* @__PURE__ */ _jsx5("link", { rel: "dns-prefetch", href: "https://i.ytimg.com" }), /* @__PURE__ */ _jsx5("link", { rel: "preconnect", href: "https://www.youtube.com" }), /* @__PURE__ */ _jsx5("link", { rel: "dns-prefetch", href: "https://www.google.com" })] }), !onCanvas ? /* @__PURE__ */ _jsx5("iframe", { loading: !showVideo ? "lazy" : void 0, style: !showVideo ? { ...videoStyle, display: "none" } : videoStyle, ...iframeProps }) : null, border && /* @__PURE__ */ _jsx5("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", boxSizing: "border-box", borderRadius, ...border } }), showVideo ? null : /* @__PURE__ */ _jsx5(PlayButton, { onClick: startVideo, isHovered, isRed })] });
}
Youtube.displayName = "YouTube";
addPropertyControls5(Youtube, { url: { type: ControlType8.String, title: "Video" }, play: { type: ControlType8.Enum, title: "Autoplay", options: Object.values(PlayOptions) }, shouldMute: { title: "Mute", type: ControlType8.Boolean, enabledTitle: "Yes", disabledTitle: "No", hidden(props) {
  return props.play === "Off";
} }, thumbnail: { title: "Thumbnail", description: "Showing a thumbnail improves performance.", type: ControlType8.Enum, options: Object.values(ThumbnailOptions), hidden(props) {
  return props.play !== "Off";
} }, isRed: { title: "Color", type: ControlType8.Boolean, enabledTitle: "Red", disabledTitle: "White" }, ...borderRadiusControl, border: { type: ControlType8.Border, optional: true }, boxShadow: { type: ControlType8.BoxShadow, optional: true, title: "Shadows" }, ...defaultEvents });
var defaultProps = { url: "https://youtu.be/6aioEoCdBJw", play: "Off", shouldMute: true, thumbnail: "Medium Quality", isRed: true, boxShadow: null, border: null };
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
  return /* @__PURE__ */ _jsx5("div", { style: { ...emptyStateStyle, overflow: "hidden" }, children: /* @__PURE__ */ _jsx5("div", { style: centerTextStyle, children: "To embed a Youtube video, add the URL to the properties\xA0panel." }) });
}
function ErrorMessage({ message }) {
  return /* @__PURE__ */ _jsx5("div", { className: "framerInternalUI-errorPlaceholder", style: { ...containerStyles, overflow: "hidden" }, children: /* @__PURE__ */ _jsxs("div", { style: centerTextStyle, children: ["Error: ", message] }) });
}
function PlayButton({ onClick, isHovered, isRed }) {
  return /* @__PURE__ */ _jsx5("button", { onClick, "aria-label": "Play", style: buttonStyle, children: /* @__PURE__ */ _jsxs("svg", { height: "100%", version: "1.1", viewBox: "0 0 68 48", width: "100%", children: [/* @__PURE__ */ _jsx5("path", { d: "M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z", fill: isHovered ? isRed ? "#f00" : "#000" : "#212121", fillOpacity: isHovered ? isRed ? 1 : 0.8 : 0.8, style: { transition: "fill .1s cubic-bezier(0.4, 0, 1, 1), fill-opacity .1s cubic-bezier(0.4, 0, 1, 1)" } }), /* @__PURE__ */ _jsx5("path", { d: "M 45,24 27,14 27,34", fill: "#fff" })] }) });
}
var buttonStyle = { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 68, height: 48, padding: 0, border: "none", background: "transparent", cursor: "pointer" };
var wrapperStyle = { position: "relative", width: "100%", height: "100%" };
var centerTextStyle = { textAlign: "center", minWidth: 140 };
var videoStyle = { position: "absolute", top: 0, left: 0, height: "100%", width: "100%" };

// http-url:https://framerusercontent.com/modules/uIVKEnvyiKaSbNLLAG44/n8zn8uKXkEwcX25sVsSr/jBZQRh5Fu.js
import { jsx as _jsx6 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls6, ControlType as ControlType9, cx as cx5, motion as motion5, useSVGTemplate as useSVGTemplate3, withCSS as withCSS5 } from "./_framer-runtime.js";
import * as React7 from "react";
import { forwardRef as forwardRef10 } from "react";
var mask5 = "var(--framer-icon-mask)";
var Base3 = /* @__PURE__ */ forwardRef10(function(props, ref) {
  return /* @__PURE__ */ _jsx6("svg", { ...props, ref, children: props.children });
});
var MotionSVG3 = motion5.create(Base3);
var SVG5 = /* @__PURE__ */ forwardRef10((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx6(MotionSVG3, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx6("svg", { ...rest, ref, children });
});
var svg3 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 5.25 C 0 6.078 0.672 6.75 1.5 6.75 L 3 6.75 C 3.828 6.75 4.5 6.078 4.5 5.25 L 4.5 1.5 C 4.5 0.672 3.828 0 3 0 L 0 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="6.75px" id="k8H0oe7BM" transform="translate(3 12)" width="4.5px"/><path d="M 4.5 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 5.25 C 0 6.078 0.672 6.75 1.5 6.75 L 3 6.75 C 3.828 6.75 4.5 6.078 4.5 5.25 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="6.75px" id="Np2Q335M5" transform="translate(16.5 12)" width="4.5px"/><path d="M 18 9 L 15 9 C 14.172 9 13.5 9.672 13.5 10.5 L 13.5 14.25 C 13.5 15.078 14.172 15.75 15 15.75 L 16.5 15.75 C 17.328 15.75 18 15.078 18 14.25 L 18 9 C 18 4.029 13.971 0 9 0 C 4.029 0 0 4.029 0 9 L 0 14.25 C 0 15.078 0.672 15.75 1.5 15.75 L 3 15.75 C 3.828 15.75 4.5 15.078 4.5 14.25 L 4.5 10.5 C 4.5 9.672 3.828 9 3 9 L 0 9" fill="transparent" height="15.75px" id="n9Hba3NDr" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/></svg>';
var getProps5 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component5 = /* @__PURE__ */ React7.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps5(props);
  const href = useSVGTemplate3("3354701611", svg3);
  return /* @__PURE__ */ _jsx6(SVG5, { ...restProps, className: cx5("framer-fnc6U", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx6("use", { href }) });
});
var css5 = [`.framer-fnc6U { -webkit-mask: ${mask5}; aspect-ratio: 1; display: block; mask: ${mask5}; width: 24px; }`];
var Icon5 = withCSS5(Component5, css5, "framer-fnc6U");
Icon5.displayName = "Headphones";
var jBZQRh5Fu_default = Icon5;
addPropertyControls6(Icon5, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType9.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType9.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType9.Number } });

// http-url:https://framerusercontent.com/modules/Yppqt3Cs3Y8TZqvASnXl/PGrowqBrgWCViHduGfsA/SmoothScroll_Prod.js
import { jsx as _jsx7 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls7, ControlType as ControlType10, withCSS as withCSS6 } from "./_framer-runtime.js";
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
  return /* @__PURE__ */ _jsx7("div", { style: props.style });
}
var SmoothScroll = withCSS6(SmoothScrollComponent, ["html.lenis { height: auto; }", ".lenis.lenis-smooth { scroll-behavior: auto !important; }", ".lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }", ".lenis.lenis-stopped { overflow: hidden; }", ".lenis.lenis-scrolling iframe { pointer-events: none; }"], "");
var SmoothScroll_Prod_default = SmoothScroll;
SmoothScroll.displayName = "Smooth Scroll";
addPropertyControls7(SmoothScroll, { intensity: { title: "Intensity", type: ControlType10.Number, defaultValue: 10, min: 0, description: "More components at [Framer University](https://frameruni.link/cc)." } });

// http-url:https://framerusercontent.com/modules/mjNwB6oTtfBVhGioIiLK/bDmrINY0xyMZwhBLuauW/TextReveal_1.js
import { jsx as _jsx8 } from "react/jsx-runtime";
import { useRef as useRef4, useEffect as useEffect8, useState as useState4 } from "react";
import { addPropertyControls as addPropertyControls8, ControlType as ControlType11, RenderTarget as RenderTarget3 } from "./_framer-runtime.js";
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
  return /* @__PURE__ */ _jsx8("div", { ref: outerRef, style: {
    minWidth: 5,
    minHeight: 5,
    width: style.width || 100,
    // Remove fixed height, let height fit content
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "flex-start",
    ...style
  }, children: /* @__PURE__ */ _jsx8(Tag, { ref: containerRef, style: { position: "sticky", top: 0, fontFamily: font?.fontFamily, fontWeight: font?.fontWeight, fontSize: fitText ? `${fontSize}px` : font?.fontSize, lineHeight: font?.lineHeight, letterSpacing: font?.letterSpacing, textAlign: font?.textAlign, margin: 0, padding: 0, width: "100%", minWidth: 5, minHeight: 5 }, children: words.map((word, index) => {
    const wordProgress = isCanvas ? 1 : scrollProgress * words.length - index;
    const progress = Math.max(0, Math.min(1, wordProgress));
    const blurAmount = initialBlur * (1 - progress);
    const color = progress === 1 ? revealColor : baseColor;
    return /* @__PURE__ */ _jsx8("span", { style: { display: "inline-block", marginRight: "0.25em", filter: `blur(${blurAmount}px)`, color, transition: "filter 0.2s ease-out, color 0.2s ease-out" }, children: word }, index);
  }) }) });
}
addPropertyControls8(TextReveal, { text: { type: ControlType11.String, title: "Text", displayTextArea: true }, baseColor: { type: ControlType11.Color, title: "Base Color", defaultValue: "#888888" }, revealColor: { type: ControlType11.Color, title: "Reveal Color", defaultValue: "#000000" }, font: { type: ControlType11.Font, title: "Font", controls: "extended", defaultFontType: "sans-serif", defaultValue: { fontSize: 24, lineHeight: 1.5, letterSpacing: "0em", variant: "Regular", textAlign: "left" } }, fullRevealDistance: { type: ControlType11.Number, title: "Full Reveal Distance", min: 100, max: 5e3, step: 10, defaultValue: 1e3 }, initialBlur: { type: ControlType11.Number, title: "Initial Blur", min: 0, max: 10, step: 0.5, defaultValue: 3 }, tag: { type: ControlType11.Enum, title: "Tag", options: ["p", "h1", "h2", "h3"], optionTitles: ["P", "H1", "H2", "H3"], defaultValue: "p", displaySegmentedControl: true }, fitText: { type: ControlType11.Boolean, title: "Responsive Text", defaultValue: false, enabledTitle: "On", disabledTitle: "Off", description: "Scale font size based on screen width" }, minFontSize: { type: ControlType11.Number, title: "Min Font Size", defaultValue: 16, min: 8, max: 48, step: 1, unit: "px", hidden: ({ fitText }) => !fitText }, maxFontSize: { type: ControlType11.Number, title: "Max Font Size", defaultValue: 72, min: 24, max: 200, step: 1, unit: "px", hidden: ({ fitText }) => !fitText } });

// http-url:https://framerusercontent.com/modules/9oUaetAEY4OVXwHagdoq/VVdu5refwyqnqx864zLZ/ABIDG920S.js
import { fontStore as fontStore2 } from "./_framer-runtime.js";
fontStore2.loadFonts(["Inter-Medium", "Inter-Bold", "Inter-BoldItalic", "Inter-MediumItalic"]);
var fonts = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/khkJkwSL66WFg8SX6Wa726c.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/0E7IMbDzcGABpBwwqNEt60wU0w.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/NTJ0nQgIF0gcDelS14zQ9NR9Q.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/QrcNhgEPfRl0LS8qz5Ln8olanl8.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JEXmejW8mXOYMtt0hyRg811kHac.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/Bo5CNzBv77CafbxOtKIkpw9egw.woff2", weight: "500" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/uy9s0iWuxiNnVt8EpTI3gzohpwo.woff2", weight: "500" }] }];
var css6 = [`.framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 20px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`, `@media (max-width: 1439px) and (min-width: 1200px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 18px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.04em; --framer-line-height: 1.3em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-wPoRI .framer-styles-preset-m1ph1t:not(.rich-text-wrapper), .framer-wPoRI .framer-styles-preset-m1ph1t.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: -0.03em; --framer-line-height: 1.4em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`];
var className = "framer-wPoRI";

// http-url:https://framerusercontent.com/modules/2j9hnOd85KI6yuxY8Iw5/ayJ6GGUTiG53sxpXxuhg/rcuh1bN8e.js
import { fontStore as fontStore3 } from "./_framer-runtime.js";
fontStore3.loadFonts(["Inter-SemiBold", "Inter-Bold", "Inter-BoldItalic", "Inter-SemiBoldItalic"]);
var fonts2 = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2", weight: "600" }] }];
var css7 = [`.framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 120px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1439px) and (min-width: 1200px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 100px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.06em; --framer-line-height: 110%; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 72px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-PYpxA .framer-styles-preset-1r1zfus:not(.rich-text-wrapper), .framer-PYpxA .framer-styles-preset-1r1zfus.rich-text-wrapper h1 { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 48px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.04em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, #0a0a0a); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
var className2 = "framer-PYpxA";

// http-url:https://framerusercontent.com/modules/khRCPAPL0LzP8oLtIiV6/MsCpDIc6RXJtpIW0cVkk/g7J7gu__d.js
import { jsx as _jsx10, jsxs as _jsxs2 } from "react/jsx-runtime";
import { addFonts, addPropertyControls as addPropertyControls10, ControlType as ControlType13, cx as cx7, getFontsFromSharedStyle, Instance, RichText, useComponentViewport, useLocaleInfo, useVariantState, withCSS as withCSS8 } from "./_framer-runtime.js";
import { LayoutGroup, motion as motion7, MotionConfigContext } from "framer-motion";
import * as React9 from "react";
import { useRef as useRef5 } from "react";

// http-url:https://framerusercontent.com/modules/EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js
import { jsx as _jsx9 } from "react/jsx-runtime";
import { addPropertyControls as addPropertyControls9, ControlType as ControlType12, cx as cx6, motion as motion6, useSVGTemplate as useSVGTemplate4, withCSS as withCSS7 } from "./_framer-runtime.js";
import * as React8 from "react";
import { forwardRef as forwardRef12 } from "react";
var mask6 = "var(--framer-icon-mask)";
var Base4 = /* @__PURE__ */ forwardRef12(function(props, ref) {
  return /* @__PURE__ */ _jsx9("svg", { ...props, ref, children: props.children });
});
var MotionSVG4 = motion6.create(Base4);
var SVG6 = /* @__PURE__ */ forwardRef12((props, ref) => {
  const { animated, layoutId, children, ...rest } = props;
  return animated ? /* @__PURE__ */ _jsx9(MotionSVG4, { ...rest, layoutId, ref, children }) : /* @__PURE__ */ _jsx9("svg", { ...rest, ref, children });
});
var svg4 = '<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 9.001 0 C 5.274 0 1.932 2.297 0.597 5.777 C -0.737 9.257 0.211 13.2 2.982 15.692 L 2.982 15.692 C 4.134 13.426 6.46 12 9.001 12 C 6.93 12 5.251 10.321 5.251 8.25 C 5.251 6.179 6.93 4.5 9.001 4.5 C 11.072 4.5 12.751 6.179 12.751 8.25 C 12.751 10.321 11.072 12 9.001 12 C 11.542 11.999 13.868 13.426 15.02 15.691 C 17.79 13.198 18.738 9.256 17.403 5.777 C 16.069 2.297 12.728 0 9.001 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="15.69187501654227px" id="ZqEqlBeTd" transform="translate(2.999 3)" width="18.00079583996478px"/><path d="M 0 3.694 C 1.151 1.428 3.477 0 6.019 0 C 8.561 0 10.887 1.428 12.037 3.694" fill="transparent" height="3.6943252075032547px" id="gGSVCm5lV" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(5.981 14.997)" width="12.037499999999994px"/><path d="M 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 Z" fill="transparent" height="18px" id="ZwB0TRUBZ" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3 3)" width="18px"/><path d="M 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 C 7.5 5.821 5.821 7.5 3.75 7.5 C 1.679 7.5 0 5.821 0 3.75 Z" fill="transparent" height="7.5px" id="QLPFV7G5_" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 7.5)" width="7.5px"/></svg>';
var getProps6 = ({ alpha, color, height, id, width, width1, ...props }) => {
  return { ...props, ezTt3ayMo: color ?? props.ezTt3ayMo ?? "rgb(0, 0, 0)", lschgej4H: width1 ?? props.lschgej4H ?? 1.5, qxTvv_EBh: alpha ?? props.qxTvv_EBh };
};
var Component6 = /* @__PURE__ */ React8.forwardRef(function(props, ref) {
  const { style, className: className4, layoutId, variant, ezTt3ayMo, lschgej4H, qxTvv_EBh, ...restProps } = getProps6(props);
  const href = useSVGTemplate4("159041337", svg4);
  return /* @__PURE__ */ _jsx9(SVG6, { ...restProps, className: cx6("framer-C66Lx", className4), layoutId, ref, role: "presentation", style: { "--1m6trwb": qxTvv_EBh, "--21h8s6": ezTt3ayMo, "--pgex8v": lschgej4H, ...style }, viewBox: "0 0 24 24", children: /* @__PURE__ */ _jsx9("use", { href }) });
});
var css8 = [`.framer-C66Lx { -webkit-mask: ${mask6}; aspect-ratio: 1; display: block; mask: ${mask6}; width: 24px; }`];
var Icon6 = withCSS7(Component6, css8, "framer-C66Lx");
Icon6.displayName = "User Circle";
var c9gjQcKTN_default = Icon6;
addPropertyControls9(Icon6, { ezTt3ayMo: { defaultValue: "rgb(0, 0, 0)", hidden: false, title: "Color", type: ControlType12.Color }, lschgej4H: { defaultValue: 1.5, displayStepper: true, hidden: false, max: 6, min: 0, step: 0.5, title: "Width", type: ControlType12.Number }, qxTvv_EBh: { defaultValue: 0, displayStepper: true, hidden: false, max: 1, min: 0, step: 0.1, title: "Alpha", type: ControlType12.Number } });

// http-url:https://framerusercontent.com/modules/pBcF8zFyeAAHWtpx9RgD/HQvhe8FTpVKst3KbWZMt/Zc7yuvel2.js
import { fontStore as fontStore4 } from "./_framer-runtime.js";
fontStore4.loadFonts(["Inter-SemiBold", "Inter-Bold", "Inter-BoldItalic", "Inter-SemiBoldItalic"]);
var fonts3 = [{ explicitInter: true, fonts: [{ family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "normal", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2", weight: "700" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/vxBnBhH8768IFAXAb4Qf6wQHKs.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/zSsEuoJdh8mcFVk976C05ZfQr8.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/b8ezwLrN7h2AUoPEENcsTMVJ0.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/mvNEIBLyHbscgHtwfsByjXUz3XY.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/6FI2EneKzM3qBy5foOZXey7coCA.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/fuyXZpVvOjq8NesCOfgirHCWyg.woff2", weight: "600" }, { family: "Inter", source: "framer", style: "italic", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/NHHeAKJVP0ZWHk5YZnQQChIsBM.woff2", weight: "600" }] }];
var css9 = [`.framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 13px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.02em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-Q5rIB .framer-styles-preset-1bxdshg:not(.rich-text-wrapper), .framer-Q5rIB .framer-styles-preset-1bxdshg.rich-text-wrapper p { --framer-font-family: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv09' on, 'cv03' on, 'cv04' on, 'cv11' on; --framer-font-size: 14px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 600; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 600; --framer-letter-spacing: -0.01em; --framer-line-height: 1.6em; --framer-paragraph-spacing: 20px; --framer-text-alignment: left; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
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
  const config = React9.useContext(MotionConfigContext);
  const transition = value ?? config.transition;
  const contextValue = React9.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx10(MotionConfigContext.Provider, { value: contextValue, children });
};
var humanReadableVariantMap = { "Orange Icon": "DMeQ_hlx6", Black: "jyERD9d9K", Orange: "do5z4yBX8" };
var Variants = motion7.create(React9.Fragment);
var getProps7 = ({ height, icon, iconVisibility, id, sectionName, width, ...props }) => {
  return { ...props, API6S1HgV: sectionName ?? props.API6S1HgV ?? "Experience", UMvm8j5lw: icon ?? props.UMvm8j5lw ?? c9gjQcKTN_default, variant: humanReadableVariantMap[props.variant] ?? props.variant ?? "jyERD9d9K", zGgPM2IQT: iconVisibility ?? props.zGgPM2IQT ?? true };
};
var createLayoutDependency = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component7 = /* @__PURE__ */ React9.forwardRef(function(props, ref) {
  const fallbackRef = useRef5(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React9.useId();
  const { activeLocale, setLocale } = useLocaleInfo();
  const componentViewport = useComponentViewport();
  const { style, className: className4, layoutId, variant, zGgPM2IQT, UMvm8j5lw, API6S1HgV, ...restProps } = getProps7(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState({ cycleOrder, defaultVariant: "jyERD9d9K", ref: refBinding, variant, variantClassNames });
  const layoutDependency = createLayoutDependency(props, variants);
  const sharedStyleClassNames = [className3];
  const scopingClassNames = cx7(serializationHash, ...sharedStyleClassNames);
  return /* @__PURE__ */ _jsx10(LayoutGroup, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx10(Variants, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx10(Transition, { value: transition1, children: /* @__PURE__ */ _jsxs2(motion7.div, { ...restProps, ...gestureHandlers, className: cx7(scopingClassNames, "framer-zzrkrz", className4, classNames), "data-framer-name": "Black", layoutDependency, layoutId: "DJPageBody__jyERD9d9K", ref: refBinding, style: { ...style }, ...addPropertyOverrides({ DMeQ_hlx6: { "data-framer-name": "Orange Icon" }, do5z4yBX8: { "data-framer-name": "Orange" } }, baseVariant, gestureVariant), children: [zGgPM2IQT !== false && /* @__PURE__ */ _jsx10(Instance, { animated: true, className: "framer-ur1hoa", Component: UMvm8j5lw, layoutDependency, layoutId: "DJPageBody__UIBPccmA6", style: { "--1m6trwb": 0.3, "--21h8s6": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--pgex8v": 1.5 }, variants: { DMeQ_hlx6: { "--21h8s6": "var(--3yj32t, rgb(142.8, 28.05, 244.79999999999998))" }, do5z4yBX8: { "--21h8s6": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } } }), /* @__PURE__ */ _jsx10(RichText, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx10(React9.Fragment, { children: /* @__PURE__ */ _jsx10(motion7.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "Text" }) }), className: "framer-6wxx5n", "data-framer-name": "section-name", fonts: ["Inter"], layoutDependency, layoutId: "DJPageBody__smKkKrOjg", style: { "--extracted-r6o4lv": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, text: API6S1HgV, variants: { do5z4yBX8: { "--extracted-r6o4lv": "var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494))" } }, verticalAlignment: "top", withExternalLayout: true, ...addPropertyOverrides({ do5z4yBX8: { children: /* @__PURE__ */ _jsx10(React9.Fragment, { children: /* @__PURE__ */ _jsx10(motion7.p, { className: "framer-styles-preset-1bxdshg", "data-styles-preset": "Zc7yuvel2", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-bf1a22a2-82cd-49d5-8dc0-25cf09996c25, color(display-p3 0.9203771471030063 0.2832121285781595 0.14944428556806494)))" }, children: "Text" }) }) } }, baseVariant, gestureVariant) })] }) }) }) });
});
var css10 = ["@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }", ".framer-iIKUf.framer-2yrihk, .framer-iIKUf .framer-2yrihk { display: block; }", ".framer-iIKUf.framer-zzrkrz { align-content: center; align-items: center; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: min-content; }", ".framer-iIKUf .framer-ur1hoa { flex: none; height: var(--framer-aspect-ratio-supported, 24px); position: relative; width: 24px; }", ".framer-iIKUf .framer-6wxx5n { flex: none; height: auto; position: relative; white-space: pre; width: auto; }", "@supports (color: color(display-p3 1 1 1)) { .framer-iIKUf { --3yj32t: color(display-p3 0.5104277129727822 0.15447154471544713 0.926829268292683); } }", ...css9];
var Framerg7J7gu__d = withCSS8(Component7, css10, "framer-iIKUf");
var g7J7gu_d_default = Framerg7J7gu__d;
Framerg7J7gu__d.displayName = "Tag";
Framerg7J7gu__d.defaultProps = { height: 25.5, width: 113.5 };
addPropertyControls10(Framerg7J7gu__d, { variant: { options: ["jyERD9d9K", "do5z4yBX8", "DMeQ_hlx6"], optionTitles: ["Black", "Orange", "Orange Icon"], title: "Variant", type: ControlType13.Enum }, zGgPM2IQT: { defaultValue: true, title: "Icon Visibility", type: ControlType13.Boolean }, onzGgPM2IQTChange: { changes: "zGgPM2IQT", type: ControlType13.ChangeHandler }, UMvm8j5lw: { defaultValue: { identifier: "module:EubP0m9UZxWvAnUpaqn7/sIKO1w9cqIu9F9VHZAnx/c9gjQcKTN.js:default", moduleId: "EubP0m9UZxWvAnUpaqn7" }, setModuleId: "omX0gWFPqDwhaiWwf6ab", title: "Icon", type: ControlType13.VectorSetItem }, API6S1HgV: { defaultValue: "Experience", displayTextArea: false, title: "Section-Name", type: ControlType13.String }, onAPI6S1HgVChange: { changes: "API6S1HgV", type: ControlType13.ChangeHandler } });
addFonts(Framerg7J7gu__d, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }] }, ...getFontsFromSharedStyle(fonts3)], { supportsExplicitInterCodegen: true });

// http-url:https://framerusercontent.com/modules/UJ9QZmmvQ0LMUoZCBenB/FOKtRXtf4HJtRmRys2P9/OGWL3He7k.js
var MotionDivWithFX = withFX(motion8.div);
var CheckBadgeFonts = getFonts(IR15KhkfN_default);
var EnvelopeFonts = getFonts(pnZtY_7Aj_default);
var MotionSectionWithFX = withFX(motion8.section);
var TagFonts = getFonts(g7J7gu_d_default);
var TextRevealFonts = getFonts(TextReveal);
var YouTubeFonts = getFonts(Youtube);
var SmoothScrollFonts = getFonts(SmoothScroll_Prod_default);
var cycleOrder2 = ["bjl67u45m", "wLTGUA7i2", "cKUOaNNo7"];
var serializationHash2 = "framer-AIrcM";
var variantClassNames2 = { bjl67u45m: "framer-v-pxxa9c", cKUOaNNo7: "framer-v-1qyhh5y", wLTGUA7i2: "framer-v-1ka2tdu" };
function addPropertyOverrides2(overrides, ...variants) {
  const nextOverrides = {};
  variants?.forEach((variant) => variant && Object.assign(nextOverrides, overrides[variant]));
  return nextOverrides;
}
var transition12 = { bounce: 0.2, delay: 0, duration: 0.4, type: "spring" };
var transformTemplate1 = (_, t) => `translateX(-50%) ${t}`;
var animation = { opacity: 0.6, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition12 };
var animation1 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition12, x: 0, y: 0 };
var animation2 = { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, transition: transition12, x: 0, y: 0 };
var animation3 = { opacity: 0, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 0 };
var transformTemplate2 = (_, t) => `translateY(-50%) ${t}`;
var Overlay = ({ children, blockDocumentScrolling, dismissWithEsc, enabled = true }) => {
  const [visible, setVisible] = useOverlayState({ blockDocumentScrolling, dismissWithEsc: enabled && dismissWithEsc });
  return children({ hide: () => setVisible(false), show: () => setVisible(true), toggle: () => setVisible(!visible), visible: enabled && visible });
};
var matchVariant = (...args) => {
  for (const arg of args) {
    if (arg && typeof arg === "string")
      return arg;
  }
  return void 0;
};
var transformTemplate3 = (_, t) => `translate(-50%, -50%) ${t}`;
var Transition2 = ({ value, children }) => {
  const config = React10.useContext(MotionConfigContext2);
  const transition = value ?? config.transition;
  const contextValue = React10.useMemo(() => ({ ...config, transition }), [JSON.stringify(transition)]);
  return /* @__PURE__ */ _jsx11(MotionConfigContext2.Provider, { value: contextValue, children });
};
var humanReadableVariantMap2 = { Desktop: "bjl67u45m", Phone: "cKUOaNNo7", Tablet: "wLTGUA7i2" };
var Variants2 = motion8.create(React10.Fragment);
var getProps8 = ({ height, id, width, ...props }) => {
  return { ...props, variant: humanReadableVariantMap2[props.variant] ?? props.variant ?? "bjl67u45m" };
};
var createLayoutDependency2 = (props, variants) => {
  if (props.layoutDependency)
    return variants.join("-") + props.layoutDependency;
  return variants.join("-");
};
var Component8 = /* @__PURE__ */ React10.forwardRef(function(props, ref) {
  const fallbackRef = useRef7(null);
  const refBinding = ref ?? fallbackRef;
  const defaultLayoutId = React10.useId();
  const { activeLocale, setLocale } = useLocaleInfo2();
  const componentViewport = useComponentViewport2();
  const { style, className: className4, layoutId, variant, ...restProps } = getProps8(props);
  const { baseVariant, classNames, clearLoadingGesture, gestureHandlers, gestureVariant, isLoading, setGestureState, setVariant, variants } = useVariantState2({ cycleOrder: cycleOrder2, defaultVariant: "bjl67u45m", ref: refBinding, variant, variantClassNames: variantClassNames2 });
  const layoutDependency = createLayoutDependency2(props, variants);
  const { activeVariantCallback, delay } = useActiveVariantCallback(baseVariant);
  const onMouseEnter13elrgn = ({ overlay }) => activeVariantCallback(async (...args) => {
    overlay.show();
  });
  const sharedStyleClassNames = [className, className2];
  const scopingClassNames = cx8(serializationHash2, ...sharedStyleClassNames);
  const ref1 = React10.useRef(null);
  const ref2 = React10.useRef(null);
  return /* @__PURE__ */ _jsx11(LayoutGroup2, { id: layoutId ?? defaultLayoutId, children: /* @__PURE__ */ _jsx11(Variants2, { animate: variants, initial: false, children: /* @__PURE__ */ _jsx11(Transition2, { value: transition12, children: /* @__PURE__ */ _jsxs3(motion8.div, { ...restProps, ...gestureHandlers, className: cx8(scopingClassNames, "framer-pxxa9c", className4, classNames), "data-framer-name": "Desktop", layoutDependency, layoutId: "DJPageBody__bjl67u45m", ref: refBinding, style: { ...style }, ...addPropertyOverrides2({ cKUOaNNo7: { "data-framer-name": "Phone" }, wLTGUA7i2: { "data-framer-name": "Tablet" } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsxs3(motion8.main, { className: "framer-1xsqhh8", "data-framer-name": "Main", layoutDependency, layoutId: "DJPageBody__POecqC8UH", style: { backgroundColor: "var(--token-5cdc0040-1d0b-4c69-ad0d-73850e0a81cc, rgb(245, 245, 245))" }, children: [/* @__PURE__ */ _jsxs3(MotionSectionWithFX, { __framer__adjustPosition: false, __framer__offset: 0, __framer__parallaxTransformEnabled: true, __framer__speed: 120, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1yfugck", "data-framer-name": "Section_Hero", layoutDependency, layoutId: "DJPageBody__Yl4OOWrL6", ...addPropertyOverrides2({ cKUOaNNo7: { __framer__speed: 110 } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1p31dcj", "data-framer-name": "nav-start", "data-nosnippet": true, layoutDependency, layoutId: "DJPageBody__GiF8xKNhW" }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-25yvq6", "data-framer-name": "nav-scroll", "data-nosnippet": true, layoutDependency, layoutId: "DJPageBody__ywscTStZ3" }), /* @__PURE__ */ _jsx11(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 470.5, intrinsicWidth: 836, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0), pixelHeight: 941, pixelWidth: 1672, sizes: `calc(${componentViewport?.width || "100vw"} + 221px)`, src: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941", srcSet: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=512&width=1672&height=941 512w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=1024&width=1672&height=941 1024w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941 1672w" }, className: "framer-1w432em", "data-framer-name": "ChatGPT Image 22 abr 2026, 22 43_40", layoutDependency, layoutId: "DJPageBody__gSQ29DnBC", ...addPropertyOverrides2({ cKUOaNNo7: { background: { alt: "", fit: "fill", intrinsicHeight: 470.5, intrinsicWidth: 836, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0), pixelHeight: 941, pixelWidth: 1672, sizes: `calc(${componentViewport?.width || "100vw"} + 1109px)`, src: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941", srcSet: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=512&width=1672&height=941 512w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=1024&width=1672&height=941 1024w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941 1672w" } }, wLTGUA7i2: { background: { alt: "", fit: "fill", intrinsicHeight: 470.5, intrinsicWidth: 836, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 800 - 871.5), pixelHeight: 941, pixelWidth: 1672, sizes: `calc(${componentViewport?.width || "100vw"} + 742px)`, src: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941", srcSet: "https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=512&width=1672&height=941 512w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?scale-down-to=1024&width=1672&height=941 1024w,https://framerusercontent.com/images/jL8S0wIyLpfcehekF7DT4Yf3P2o.png?width=1672&height=941 1672w" } } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1a03c20", "data-framer-name": "Dark-Overlay", layoutDependency, layoutId: "DJPageBody__NDDZB4lAp", style: { background: "radial-gradient(50% 50% at 50% 50%, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0.5) 100%)", opacity: 0.61 } }) }), /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-12f21sp", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "DJPageBody__UMZ4wLEX2", children: [/* @__PURE__ */ _jsxs3(MotionDivWithFX, { __framer__styleTransformEffectEnabled: true, __framer__transformTargets: [{ target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 25 } }, { target: { opacity: 1, rotate: 0, rotateX: 0, rotateY: 0, scale: 1, skewX: 0, skewY: 0, x: 0, y: 470 } }], __framer__transformTrigger: "onScroll", __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1g9fjbe", "data-framer-name": "text-left-wrapper", layoutDependency, layoutId: "DJPageBody__BlTiho6t6", children: [/* @__PURE__ */ _jsx11(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 2404, intrinsicWidth: 3840, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 40 + 720 - 485.5), pixelHeight: 2404, pixelWidth: 3840, sizes: "930px", src: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404", srcSet: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=512&width=3840&height=2404 512w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=1024&width=3840&height=2404 1024w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=2048&width=3840&height=2404 2048w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404 3840w" }, className: "framer-44umgd", layoutDependency, layoutId: "DJPageBody__kF8hZyd5z", transformTemplate: transformTemplate1, ...addPropertyOverrides2({ cKUOaNNo7: { background: { alt: "", fit: "fill", intrinsicHeight: 2404, intrinsicWidth: 3840, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 0 + 24 + 672 + -17.5), pixelHeight: 2404, pixelWidth: 3840, sizes: `calc((${componentViewport?.width || "100vw"} - 48px) * 0.9942 + 308px)`, src: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404", srcSet: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=512&width=3840&height=2404 512w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=1024&width=3840&height=2404 1024w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=2048&width=3840&height=2404 2048w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404 3840w" }, transformTemplate: void 0 }, wLTGUA7i2: { background: { alt: "", fit: "fill", intrinsicHeight: 2404, intrinsicWidth: 3840, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 0 + 0 + 0 + 7.76 + 72 + 828 - 485.5), pixelHeight: 2404, pixelWidth: 3840, sizes: "930px", src: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404", srcSet: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=512&width=3840&height=2404 512w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=1024&width=3840&height=2404 1024w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=2048&width=3840&height=2404 2048w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404 3840w" } } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgba(255, 255, 255, 0.5))" }, children: "Since 11 years old" }) }), className: "framer-11o3civ", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "DJPageBody__parQAgVCm", style: { "--extracted-r6o4lv": "rgba(255, 255, 255, 0.5)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline", scale: 2 }, verticalAlignment: "top", withExternalLayout: true })] }), /* @__PURE__ */ _jsx11(Overlay, { blockDocumentScrolling: false, dismissWithEsc: false, children: (overlay) => /* @__PURE__ */ _jsx11(_Fragment2, { children: /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-uz2rg9", "data-highlight": true, id: `${layoutId}-uz2rg9`, layoutDependency, layoutId: "DJPageBody__uIHwoVK46", onMouseEnter: onMouseEnter13elrgn({ overlay }), ref: ref1, style: { backdropFilter: "blur(5px)", borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0, WebkitBackdropFilter: "blur(5px)" }, variants: { cKUOaNNo7: { borderBottomLeftRadius: 11, borderBottomRightRadius: 11, borderTopLeftRadius: 11, borderTopRightRadius: 11 } }, whileHover: animation, children: [/* @__PURE__ */ _jsx11(SVG7, { className: "framer-106pa72", layoutDependency, layoutId: "DJPageBody__GXsneidj4", radius: 12, requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 146 46" overflow="visible"><path d="M 0 12 C 0 5.373 5.373 0 12 0 L 134 0 C 140.627 0 146 5.373 146 12 L 146 34 C 146 40.627 140.627 46 134 46 L 12 46 C 5.373 46 0 40.627 0 34 Z" fill="rgba(255, 255, 255, 0.2)"></path></svg>', withExternalLayout: true, ...addPropertyOverrides2({ cKUOaNNo7: { svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 149 48" overflow="visible"><path d="M 0 12 C 0 5.373 5.373 0 12 0 L 137 0 C 143.627 0 149 5.373 149 12 L 149 36 C 149 42.627 143.627 48 137 48 L 12 48 C 5.373 48 0 42.627 0 36 Z" fill="rgba(255, 255, 255, 0.2)"></path></svg>' } }, baseVariant, gestureVariant) }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-size": "26px", "--framer-font-weight": "500", "--framer-text-alignment": "center", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Hire Me" }) }), className: "framer-1nwkg", fonts: ["Inter-Medium"], layoutDependency, layoutId: "DJPageBody__dCc3rZIt1", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "center", withExternalLayout: true }), /* @__PURE__ */ _jsx11(AnimatePresence, { children: overlay.visible && /* @__PURE__ */ _jsx11(Floating, { alignment: "center", anchorRef: ref1, className: cx8(scopingClassNames, classNames), collisionDetection: true, collisionDetectionPadding: 20, "data-framer-portal-id": `${layoutId}-uz2rg9`, offsetX: -46.9999964851886, offsetY: -197.99999867007136, onDismiss: overlay.hide, placement: "bottom", safeArea: true, zIndex: 11, ...addPropertyOverrides2({ cKUOaNNo7: { offsetX: 2454221248626709e-20, offsetY: -197.499981216155 }, wLTGUA7i2: { offsetX: -45.99999820697121, offsetY: -203.99999774387106 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsxs3(MotionDivWithFX, { __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, animate: animation2, className: "framer-1w9akoh", exit: animation1, initial: animation3, layoutDependency, layoutId: "DJPageBody__ivoGYuazb", ref: ref2, role: "dialog", style: { backdropFilter: "blur(10px)", backgroundColor: "rgba(255, 255, 255, 0.15)", borderBottomLeftRadius: 16, borderBottomRightRadius: 16, borderTopLeftRadius: 16, borderTopRightRadius: 16, boxShadow: "0px 10px 20px 0px rgba(0, 0, 0, 0.05)", WebkitBackdropFilter: "blur(10px)" }, children: [/* @__PURE__ */ _jsx11(Link, { href: "https://www.instagram.com/joelruizdj?igsh=MXA1bWVpcGVrOXg5Zg%3D%3D&utm_source=qr", motionChild: true, nodeId: "ifJltpMtK", openInNewTab: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsxs3(motion8.a, { className: "framer-ezwyq0 framer-fpb5dc", layoutDependency, layoutId: "DJPageBody__ifJltpMtK", children: [/* @__PURE__ */ _jsx11(SVG7, { className: "framer-1qv8ws2", layoutDependency, layoutId: "DJPageBody__lAToPnlBl", radius: 5, requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 214 56" overflow="visible"><path d="M 0 5 C 0 2.239 2.239 0 5 0 L 209 0 C 211.761 0 214 2.239 214 5 L 214 51 C 214 53.761 211.761 56 209 56 L 5 56 C 2.239 56 0 53.761 0 51 Z" fill="rgba(255, 255, 255, 0.24)"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx11(IR15KhkfN_default, { animated: true, className: "framer-1ei6hd6", layoutDependency, layoutId: "DJPageBody__ZGTbBY7aN", style: { "--szd5nr": "rgb(255, 255, 255)" }, transformTemplate: transformTemplate2 }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-size": "15px", "--framer-font-weight": "500", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "Instagram" }) }), className: "framer-njxvhv", fonts: ["Inter-Medium"], layoutDependency, layoutId: "DJPageBody__XDtBb5FHe", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-size": "10px", "--framer-font-weight": "500", "--framer-text-color": "var(--extracted-r6o4lv, rgba(255, 255, 255, 0.38))" }, children: "@joelruizdj" }) }), className: "framer-cwpnu7", fonts: ["Inter-Medium"], layoutDependency, layoutId: "DJPageBody__Aeb0xmajE", style: { "--extracted-r6o4lv": "rgba(255, 255, 255, 0.38)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] }) }), /* @__PURE__ */ _jsx11(Link, { href: "joelruizalcaide1@gmail.com", motionChild: true, nodeId: "Sz2u6_ONY", openInNewTab: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsxs3(motion8.a, { className: "framer-1h5ngxi framer-fpb5dc", layoutDependency, layoutId: "DJPageBody__Sz2u6_ONY", children: [/* @__PURE__ */ _jsx11(SVG7, { className: "framer-ln789u", layoutDependency, layoutId: "DJPageBody__afYtvnfYH", radius: 5, requiresOverflowVisible: false, svg: '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 214 56" overflow="visible"><path d="M 0 5 C 0 2.239 2.239 0 5 0 L 209 0 C 211.761 0 214 2.239 214 5 L 214 51 C 214 53.761 211.761 56 209 56 L 5 56 C 2.239 56 0 53.761 0 51 Z" fill="rgba(255, 255, 255, 0.24)"></path></svg>', withExternalLayout: true }), /* @__PURE__ */ _jsx11(pnZtY_7Aj_default, { animated: true, className: "framer-4g5s07", layoutDependency, layoutId: "DJPageBody__grE2w02pK", style: { "--szd5nr": "rgb(255, 255, 255)" }, transformTemplate: transformTemplate2 }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-size": "15px", "--framer-font-weight": "500", "--framer-text-color": "var(--extracted-r6o4lv, rgb(255, 255, 255))" }, children: "E-mail" }) }), className: "framer-1n9p8je", fonts: ["Inter-Medium"], layoutDependency, layoutId: "DJPageBody__x_WvG_BsG", style: { "--extracted-r6o4lv": "rgb(255, 255, 255)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { dir: "auto", style: { "--font-selector": "SW50ZXItTWVkaXVt", "--framer-font-size": "10px", "--framer-font-weight": "500", "--framer-text-color": "var(--extracted-r6o4lv, rgba(255, 255, 255, 0.38))" }, children: "joelruizalcaide1@gmail.com" }) }), className: "framer-gazz9d", fonts: ["Inter-Medium"], layoutDependency, layoutId: "DJPageBody__qZBBpdzMD", style: { "--extracted-r6o4lv": "rgba(255, 255, 255, 0.38)", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] }) })] }) }) })] }) }) })] })] }), /* @__PURE__ */ _jsx11(motion8.section, { className: "framer-15amba7", "data-framer-name": "Secton_About", layoutDependency, layoutId: "DJPageBody__M183T3yjl", style: { backgroundColor: "var(--token-5cdc0040-1d0b-4c69-ad0d-73850e0a81cc, rgb(245, 245, 245))" }, children: /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-he2s85", "data-framer-name": "Content", layoutDependency, layoutId: "DJPageBody__FyS2ZUfE2", children: /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-56ekkm", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "DJPageBody__Jm4sJvcqa", children: [/* @__PURE__ */ _jsx11(ComponentViewportProvider, { height: 25, width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 80px) / 3, 1px)`, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 800 + 108 + 0 + 0 + 0 + 0 + 0, ...addPropertyOverrides2({ cKUOaNNo7: { width: void 0 }, wLTGUA7i2: { width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 48px) / 4, 1px)` } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-1w1rgm7-container", layoutDependency, layoutId: "DJPageBody__lDgXnfX4V-container", nodeId: "lDgXnfX4V", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(g7J7gu_d_default, { API6S1HgV: "About Me", height: "100%", id: "lDgXnfX4V", layoutId: "DJPageBody__lDgXnfX4V", UMvm8j5lw: UvPxI2Cnv_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-s4kx8o", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "DJPageBody__NY7rbsxjo", children: [/* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-gg4er1-container", "data-code-component-plugin-id": "84d4c1", isAuthoredByUser: true, layoutDependency, layoutId: "DJPageBody__P4Ebt3x2i-container", nodeId: "P4Ebt3x2i", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(TextReveal, { baseColor: "var(--token-31730210-9df1-4437-b460-7850e2d7c080, rgb(212, 212, 212))", fitText: false, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "48px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 800, height: "100%", id: "P4Ebt3x2i", initialBlur: 0, layoutId: "DJPageBody__P4Ebt3x2i", maxFontSize: 100, minFontSize: 32, revealColor: "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", style: { width: "100%" }, tag: "h2", text: "As a DJ I go by Joel Ruiz and love to mix different cultures and styles.", width: "100%", ...addPropertyOverrides2({ cKUOaNNo7: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "28px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 600 }, wLTGUA7i2: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "36px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" } } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "I am always eager to entertain crowds with my music selection and seamless transitions bringing everyone together in the same hypnotic wavelength and energy." }) }), className: "framer-1jcj5eu", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "DJPageBody__NSlat7hyK", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] })] }) }) }), /* @__PURE__ */ _jsx11(motion8.section, { className: "framer-mlp31j", "data-framer-name": "Secton_Features", layoutDependency, layoutId: "DJPageBody__f7UERY4og", children: /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-i9wseg", "data-framer-name": "Content", layoutDependency, layoutId: "DJPageBody__Mw_j70EiQ", children: /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-1kfs3d0", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "DJPageBody__hF5Hie6fI", children: [/* @__PURE__ */ _jsx11(ComponentViewportProvider, { height: 25, width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 80px) / 3, 50px)`, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1418 + 40 + 0 + 0 + 0 + 0 + 0, ...addPropertyOverrides2({ cKUOaNNo7: { width: "320px", y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1439 + 40 + 0 + 0 + 0 + 0 + 0 }, wLTGUA7i2: { width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 48px) / 4, 50px)`, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1366 + 40 + 0 + 0 + 0 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-459i71-container", layoutDependency, layoutId: "DJPageBody__o5eJ8_PYa-container", nodeId: "o5eJ8_PYa", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(g7J7gu_d_default, { API6S1HgV: "Music", height: "100%", id: "o5eJ8_PYa", layoutId: "DJPageBody__o5eJ8_PYa", style: { width: "100%" }, UMvm8j5lw: OFYXFrstg_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-1bac0tx", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "DJPageBody__ubUZtDFCS", children: [/* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-10l2kld-container", "data-code-component-plugin-id": "84d4c1", isAuthoredByUser: true, layoutDependency, layoutId: "DJPageBody__VIzM4uEem-container", nodeId: "VIzM4uEem", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(TextReveal, { baseColor: "var(--token-31730210-9df1-4437-b460-7850e2d7c080, rgb(212, 212, 212))", fitText: false, font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "48px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 800, height: "100%", id: "VIzM4uEem", initialBlur: 0, layoutId: "DJPageBody__VIzM4uEem", maxFontSize: 100, minFontSize: 32, revealColor: "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", style: { width: "100%" }, tag: "h2", text: "Although I can play many other genres such as soul or R&B, I usually like to play electronic music like Afrohouse, Deep House, and trending sounds that everybody can vibe to. ", width: "100%", ...addPropertyOverrides2({ cKUOaNNo7: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "28px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" }, fullRevealDistance: 600 }, wLTGUA7i2: { font: { fontFamily: '"Inter", "Inter Placeholder", sans-serif', fontSize: "36px", fontStyle: "normal", fontWeight: 600, letterSpacing: "-0.06em", lineHeight: "110%", textAlign: "left" } } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.p, { className: "framer-styles-preset-m1ph1t", "data-styles-preset": "ABIDG920S", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122)))" }, children: "I consider myself versatile because I am always pushing my boundaries and eager to learn about new genres. I always like to mix in my spanish roots through subtle flamenco accents in whichever style I'm playing." }) }), className: "framer-3f5fut", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "DJPageBody__ojgoMpk4W", style: { "--extracted-r6o4lv": "var(--token-f94fe4ea-a61f-48d0-bc26-d7667223d91a, rgb(122, 122, 122))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true })] })] }) }) }), /* @__PURE__ */ _jsxs3(motion8.section, { className: "framer-eko2zy", "data-framer-name": "Secton_Projects", layoutDependency, layoutId: "DJPageBody__flKWJWvtQ", children: [/* @__PURE__ */ _jsx11(motion8.div, { className: "framer-104cl", "data-framer-name": "Content", layoutDependency, layoutId: "DJPageBody__ZVXB6ZEGA", children: /* @__PURE__ */ _jsxs3(MotionDivWithFX, { __framer__adjustPosition: false, __framer__offset: 0, __framer__parallaxTransformEnabled: true, __framer__speed: 98, __perspectiveFX: false, __smartComponentFX: true, __targetOpacity: 1, className: "framer-1qbynzd", "data-framer-name": "top-wrapper", layoutDependency, layoutId: "DJPageBody__VoJc2hrBZ", ...addPropertyOverrides2({ cKUOaNNo7: { __framer__parallaxTransformEnabled: void 0 } }, baseVariant, gestureVariant), children: [/* @__PURE__ */ _jsx11(ComponentViewportProvider, { height: 25, width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 80px) / 3, 1px)`, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1912 + 148 + 0 + 0 + 0 + 0 + 0, ...addPropertyOverrides2({ cKUOaNNo7: { width: void 0, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1930 + 120 + 0 + 0 + 0 + 0 + 0 }, wLTGUA7i2: { width: `max((min(${componentViewport?.width || "100vw"}, 1520px) - 48px) / 4, 1px)`, y: (componentViewport?.y || 0) + 0 + 0 + 0 + 1876 + 148 + 0 + 0 + 0 + 0 + 0 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-1l7u04e-container", layoutDependency, layoutId: "DJPageBody__FR7FQE3yf-container", nodeId: "FR7FQE3yf", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(g7J7gu_d_default, { API6S1HgV: "Sessions", height: "100%", id: "FR7FQE3yf", layoutId: "DJPageBody__FR7FQE3yf", UMvm8j5lw: jBZQRh5Fu_default, variant: matchVariant("jyERD9d9K"), width: "100%", zGgPM2IQT: true }) }) }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1kt9pu2", "data-framer-name": "text-wrapper", layoutDependency, layoutId: "DJPageBody__L0UsVxD5f", children: /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-y3qfv9", "data-framer-name": "top-stack", layoutDependency, layoutId: "DJPageBody__teCmhbrNw", children: /* @__PURE__ */ _jsx11(RichText2, { __fromCanvasComponent: true, children: /* @__PURE__ */ _jsx11(React10.Fragment, { children: /* @__PURE__ */ _jsx11(motion8.h2, { className: "framer-styles-preset-1r1zfus", "data-styles-preset": "rcuh1bN8e", dir: "auto", style: { "--framer-text-alignment": "left", "--framer-text-color": "var(--extracted-1of0zx5, var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0)))" }, children: "Watch me in action." }) }), className: "framer-f672zx", "data-framer-name": "Headline", fonts: ["Inter"], layoutDependency, layoutId: "DJPageBody__tzDwQXM2o", style: { "--extracted-1of0zx5": "var(--token-7722b0e5-b2a7-4a2e-a0e2-ea72919c2a43, rgb(0, 0, 0))", "--framer-link-text-color": "rgb(0, 153, 255)", "--framer-link-text-decoration": "underline" }, verticalAlignment: "top", withExternalLayout: true }) }) })] }) }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-jxnn4s", "data-framer-name": "bg_lines", layoutDependency, layoutId: "DJPageBody__jf9T1bKTk", children: /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-1hemizy", "data-framer-name": "lines-wrapper", layoutDependency, layoutId: "DJPageBody__KcdrEXn6J", style: { backgroundColor: "var(--token-5cdc0040-1d0b-4c69-ad0d-73850e0a81cc, rgb(245, 245, 245))" }, children: [/* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1hebl5o", layoutDependency, layoutId: "DJPageBody__hYYKnJwKX" }), /* @__PURE__ */ _jsxs3(motion8.div, { className: "framer-olfl95", "data-framer-name": "lines", layoutDependency, layoutId: "DJPageBody__uGchhtvhu", children: [/* @__PURE__ */ _jsx11(motion8.div, { className: "framer-16ips08", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__qJ6EBPS1X", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))", opacity: 0 } }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1bm59w9", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__hrLlztOc1", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))" } }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1lo6gpc", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__ZGRBde8Az", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))", opacity: 0 } }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1x5yew8", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__KQb9tfyaI", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))", opacity: 0 } }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1st5lr2", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__GAOS7zVQV", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))" } }), /* @__PURE__ */ _jsx11(motion8.div, { className: "framer-1xg9dwk", "data-framer-name": "line", layoutDependency, layoutId: "DJPageBody__A8dDcZ25_", style: { backgroundColor: "var(--token-ccb75499-9c3b-4479-acfe-49dadb9f5052, rgb(229, 229, 229))", opacity: 0 } })] })] }) })] }), /* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-1ev8r1u-container", isModuleExternal: true, layoutDependency, layoutId: "DJPageBody__mCoRtu6DO-container", nodeId: "mCoRtu6DO", rendersWithMotion: true, scopeId: "OGWL3He7k", ...addPropertyOverrides2({ cKUOaNNo7: { transformTemplate: transformTemplate3 }, wLTGUA7i2: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(Youtube, { borderRadius: 28, bottomLeftRadius: 28, bottomRightRadius: 28, boxShadow: "1px 19px 42px 0px rgba(0, 0, 0, 0.25)", height: "100%", id: "mCoRtu6DO", isMixedBorderRadius: false, isRed: false, layoutId: "DJPageBody__mCoRtu6DO", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 28, topRightRadius: 28, url: "https://youtu.be/FEPX0_ck4ac", width: "100%", ...addPropertyOverrides2({ cKUOaNNo7: { borderRadius: 16, bottomLeftRadius: 16, bottomRightRadius: 16, topLeftRadius: 16, topRightRadius: 16 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-1ancuwo-container", isModuleExternal: true, layoutDependency, layoutId: "DJPageBody__l6qzBt9Vw-container", nodeId: "l6qzBt9Vw", rendersWithMotion: true, scopeId: "OGWL3He7k", ...addPropertyOverrides2({ cKUOaNNo7: { transformTemplate: transformTemplate3 }, wLTGUA7i2: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(Youtube, { borderRadius: 28, bottomLeftRadius: 28, bottomRightRadius: 28, boxShadow: "1px 19px 42px 0px rgba(0, 0, 0, 0.25)", height: "100%", id: "l6qzBt9Vw", isMixedBorderRadius: false, isRed: false, layoutId: "DJPageBody__l6qzBt9Vw", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 28, topRightRadius: 28, url: "https://youtu.be/d5QJTv-5acc", width: "100%", ...addPropertyOverrides2({ cKUOaNNo7: { borderRadius: 16, bottomLeftRadius: 16, bottomRightRadius: 16, topLeftRadius: 16, topRightRadius: 16 } }, baseVariant, gestureVariant) }) }) }), /* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-15ne3qz-container", isModuleExternal: true, layoutDependency, layoutId: "DJPageBody__rGmsHi6iL-container", nodeId: "rGmsHi6iL", rendersWithMotion: true, scopeId: "OGWL3He7k", ...addPropertyOverrides2({ cKUOaNNo7: { transformTemplate: transformTemplate1 }, wLTGUA7i2: { transformTemplate: transformTemplate1 } }, baseVariant, gestureVariant), children: /* @__PURE__ */ _jsx11(Youtube, { borderRadius: 28, bottomLeftRadius: 28, bottomRightRadius: 28, boxShadow: "1px 19px 42px 0px rgba(0, 0, 0, 0.25)", height: "100%", id: "rGmsHi6iL", isMixedBorderRadius: false, isRed: false, layoutId: "DJPageBody__rGmsHi6iL", play: "Off", shouldMute: true, style: { height: "100%", width: "100%" }, thumbnail: "High Quality", topLeftRadius: 28, topRightRadius: 28, url: "https://youtu.be/ATvm8D_YkgA", width: "100%", ...addPropertyOverrides2({ cKUOaNNo7: { borderRadius: 16, bottomLeftRadius: 16, bottomRightRadius: 16, topLeftRadius: 16, topRightRadius: 16 } }, baseVariant, gestureVariant) }) }) })] }), /* @__PURE__ */ _jsx11(ComponentViewportProvider, { children: /* @__PURE__ */ _jsx11(SmartComponentScopedContainer, { className: "framer-15tfij5-container", isAuthoredByUser: true, isModuleExternal: true, layoutDependency, layoutId: "DJPageBody__o3CvWMGOu-container", nodeId: "o3CvWMGOu", rendersWithMotion: true, scopeId: "OGWL3He7k", children: /* @__PURE__ */ _jsx11(SmoothScroll_Prod_default, { height: "100%", id: "o3CvWMGOu", intensity: 10, layoutId: "DJPageBody__o3CvWMGOu", width: "100%" }) }) }), /* @__PURE__ */ _jsx11(Image1, { background: { alt: "", fit: "fill", intrinsicHeight: 1202, intrinsicWidth: 1920, loading: getLoadingLazyAtYPosition((componentViewport?.y || 0) + 0 + 5028), pixelHeight: 2404, pixelWidth: 3840, sizes: "1920px", src: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404", srcSet: "https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=512&width=3840&height=2404 512w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=1024&width=3840&height=2404 1024w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?scale-down-to=2048&width=3840&height=2404 2048w,https://framerusercontent.com/images/czATRDMm4iviPEBVkWhuR3HDhDE.png?width=3840&height=2404 3840w" }, className: "framer-j51mtp", "data-framer-name": "Adobe Express - file", layoutDependency, layoutId: "DJPageBody__HXwN89DWH" })] }) }) }) });
});
var css11 = [".framer-AIrcM.framer-fpb5dc, .framer-AIrcM .framer-fpb5dc { display: block; }", ".framer-AIrcM.framer-pxxa9c { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1xsqhh8 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 4828px; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1yfugck { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 800px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; z-index: 4; }", ".framer-AIrcM .framer-1p31dcj { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 0px; z-index: 1; }", ".framer-AIrcM .framer-25yvq6 { flex: none; height: 0px; left: 0px; overflow: hidden; position: absolute; right: 0px; top: 220px; z-index: 1; }", ".framer-AIrcM .framer-1w432em { aspect-ratio: 1.7768331562167907 / 1; flex: none; height: auto; left: -20px; overflow: visible; position: absolute; right: -201px; top: 0px; z-index: 1; }", ".framer-AIrcM .framer-1a03c20 { bottom: -3px; flex: none; overflow: hidden; position: absolute; right: 201px; top: 0px; width: 1925px; z-index: 1; }", ".framer-AIrcM .framer-12f21sp { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 100%; justify-content: space-between; overflow: var(--overflow-clip-fallback, clip); padding: 40px; position: relative; width: 100%; z-index: 2; }", ".framer-AIrcM .framer-1g9fjbe { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: 720px; justify-content: flex-end; left: calc(49.416666666666686% - 938px / 2); overflow: var(--overflow-clip-fallback, clip); padding: 0px 0px 40px 0px; position: absolute; top: calc(50.00000000000002% - 720px / 2); width: 938px; z-index: 1; }", ".framer-AIrcM .framer-44umgd { aspect-ratio: 2.0843373493975905 / 1; bottom: 40px; flex: none; height: auto; left: 50%; position: absolute; width: 930px; z-index: 1; }", ".framer-AIrcM .framer-11o3civ { bottom: 104px; flex: none; left: calc(50.746268656716445% - 316px / 2); position: absolute; top: 580px; white-space: pre-wrap; width: 316px; word-break: break-word; word-wrap: break-word; z-index: 1; }", ".framer-AIrcM .framer-uz2rg9 { bottom: 40px; flex: none; height: 52px; overflow: var(--overflow-clip-fallback, clip); position: absolute; right: -13px; width: 187px; will-change: var(--framer-will-change-effect-override, transform); z-index: 1; }", ".framer-AIrcM .framer-106pa72 { height: 46px; left: 3px; position: absolute; top: 3px; width: 146px; }", ".framer-AIrcM .framer-1nwkg { flex: none; height: 40px; left: 24px; position: absolute; top: calc(50.00000000000002% - 40px / 2); white-space: pre-wrap; width: 104px; word-break: break-word; word-wrap: break-word; z-index: 1; }", ".framer-AIrcM .framer-1w9akoh { height: 144px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 238px; will-change: var(--framer-will-change-override, transform); }", ".framer-AIrcM .framer-ezwyq0 { flex: none; height: 56px; left: calc(50.00000000000002% - 214px / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; top: 13px; width: 214px; }", ".framer-AIrcM .framer-1qv8ws2, .framer-AIrcM .framer-ln789u { height: 56px; left: 0px; position: absolute; top: 0px; width: 214px; }", ".framer-AIrcM .framer-1ei6hd6, .framer-AIrcM .framer-4g5s07 { aspect-ratio: 1 / 1; flex: none; height: auto; left: 19px; position: absolute; top: 50%; width: 24px; }", ".framer-AIrcM .framer-njxvhv, .framer-AIrcM .framer-1n9p8je { flex: none; height: 15px; left: calc(48.13084112149535% - 89px / 2); position: absolute; top: 12px; white-space: pre-wrap; width: 89px; word-break: break-word; word-wrap: break-word; }", ".framer-AIrcM .framer-cwpnu7 { bottom: 12px; flex: none; height: 15px; left: calc(48.13084112149535% - 89px / 2); position: absolute; white-space: pre-wrap; width: 89px; word-break: break-word; word-wrap: break-word; }", ".framer-AIrcM .framer-1h5ngxi { bottom: 13px; flex: none; height: 56px; left: calc(50.00000000000002% - 214px / 2); overflow: var(--overflow-clip-fallback, clip); position: absolute; text-decoration: none; width: 214px; }", ".framer-AIrcM .framer-gazz9d { bottom: 12px; flex: none; height: 15px; left: 59px; position: absolute; white-space: pre-wrap; width: 142px; word-break: break-word; word-wrap: break-word; }", ".framer-AIrcM .framer-15amba7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1520px; overflow: hidden; padding: 108px 40px 148px 40px; position: relative; width: 100%; z-index: 3; }", ".framer-AIrcM .framer-he2s85, .framer-AIrcM .framer-i9wseg { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-56ekkm { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1w1rgm7-container, .framer-AIrcM .framer-459i71-container, .framer-AIrcM .framer-1l7u04e-container { align-self: start; flex: none; height: auto; justify-self: start; position: relative; width: 100%; }", ".framer-AIrcM .framer-s4kx8o { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px 40px 0px 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-gg4er1-container { flex: none; height: auto; position: relative; width: 100%; }", ".framer-AIrcM .framer-1jcj5eu, .framer-AIrcM .framer-3f5fut { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 60%; word-break: break-word; word-wrap: break-word; }", ".framer-AIrcM .framer-mlp31j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1520px; overflow: hidden; padding: 40px 40px 92px 40px; position: relative; width: 100%; z-index: 3; }", ".framer-AIrcM .framer-1kfs3d0 { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1bac0tx { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-10l2kld-container { flex: none; height: auto; position: relative; width: 92%; }", ".framer-AIrcM .framer-eko2zy { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1520px; overflow: visible; padding: 148px 40px 0px 40px; position: relative; width: 100%; z-index: 3; }", ".framer-AIrcM .framer-104cl { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1qbynzd { display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(1px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: 100%; z-index: 1; }", ".framer-AIrcM .framer-1kt9pu2 { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; grid-column: span 2; height: min-content; justify-content: flex-start; justify-self: start; max-width: 958px; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-y3qfv9 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: hidden; padding: 0px; position: relative; width: 100%; }", ".framer-AIrcM .framer-f672zx { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 840px; word-break: break-word; word-wrap: break-word; }", ".framer-AIrcM .framer-jxnn4s { -webkit-user-select: none; align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; justify-content: space-between; left: calc(50.00000000000002% - 100% / 2); overflow: hidden; padding: 0px; pointer-events: none; position: absolute; top: 0px; user-select: none; width: 100%; z-index: -1; }", ".framer-AIrcM .framer-1hemizy { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: center; overflow: hidden; padding: 0px 80px 0px 80px; position: relative; width: 100%; }", ".framer-AIrcM .framer-1hebl5o { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; max-width: 1360px; min-height: 300px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1px; }", ".framer-AIrcM .framer-olfl95 { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; height: 100%; justify-content: space-between; max-width: 1360px; overflow: hidden; padding: 0px; position: relative; width: 1px; z-index: 4; }", ".framer-AIrcM .framer-16ips08, .framer-AIrcM .framer-1bm59w9, .framer-AIrcM .framer-1lo6gpc, .framer-AIrcM .framer-1x5yew8, .framer-AIrcM .framer-1st5lr2, .framer-AIrcM .framer-1xg9dwk { flex: none; height: 100%; overflow: hidden; position: relative; width: 1px; }", ".framer-AIrcM .framer-1ev8r1u-container { bottom: 1501px; flex: none; height: 595px; left: calc(50.00000000000002% - 1058px / 2); position: absolute; width: 1058px; z-index: 1; }", ".framer-AIrcM .framer-1ancuwo-container { bottom: 843px; flex: none; height: 595px; left: calc(50.00000000000002% - 1058px / 2); position: absolute; width: 1058px; z-index: 1; }", ".framer-AIrcM .framer-15ne3qz-container { bottom: 185px; flex: none; height: 595px; left: calc(50.00000000000002% - 1058px / 2); position: absolute; width: 1058px; z-index: 1; }", ".framer-AIrcM .framer-15tfij5-container { flex: none; height: auto; position: relative; width: auto; }", ".framer-AIrcM .framer-j51mtp { aspect-ratio: 1.5973377703826954 / 1; flex: none; height: auto; overflow: visible; position: relative; width: 1920px; }", ".framer-AIrcM.framer-v-1ka2tdu.framer-pxxa9c { width: 100%; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1p31dcj, .framer-AIrcM.framer-v-1qyhh5y .framer-1p31dcj { order: 0; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-25yvq6 { order: 1; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1w432em { bottom: -2px; left: -277px; order: 2; right: -465px; top: unset; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1a03c20 { bottom: 0px; right: -87px; width: 1938px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-12f21sp { height: 98%; order: 3; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1g9fjbe { height: 828px; left: -68px; right: -59px; top: 72px; width: unset; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-11o3civ { bottom: 87px; left: calc(50.746268656716445% - 224px / 2); top: 859px; width: 224px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-uz2rg9 { bottom: 43px; height: 48px; left: 588px; right: unset; width: 150px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-106pa72 { top: 2px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-15amba7 { padding: 108px 24px 80px 24px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-56ekkm, .framer-AIrcM.framer-v-1ka2tdu .framer-1qbynzd { grid-template-columns: repeat(4, minmax(1px, 1fr)); }", ".framer-AIrcM.framer-v-1ka2tdu .framer-s4kx8o { gap: 48px; grid-column: span 3; padding: 0px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1jcj5eu, .framer-AIrcM.framer-v-1ka2tdu .framer-3f5fut { width: 72%; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-mlp31j { padding: 40px 24px 92px 24px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1kfs3d0 { grid-template-columns: repeat(4, minmax(50px, 1fr)); }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1bac0tx, .framer-AIrcM.framer-v-1ka2tdu .framer-1kt9pu2 { gap: 48px; grid-column: span 3; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-eko2zy { padding: 148px 24px 0px 24px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-f672zx { width: 392px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1hemizy { padding: 0px 24px 0px 24px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1ev8r1u-container { aspect-ratio: 1.7781512605042016 / 1; bottom: 1727px; height: auto; left: 50%; width: 716px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-1ancuwo-container { aspect-ratio: 1.7781512605042016 / 1; bottom: 1261px; height: auto; left: 50%; width: 716px; }", ".framer-AIrcM.framer-v-1ka2tdu .framer-15ne3qz-container { aspect-ratio: 1.7781512605042016 / 1; bottom: 794px; height: auto; left: 50%; width: 716px; }", ".framer-AIrcM.framer-v-1qyhh5y.framer-pxxa9c { width: 100%; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-25yvq6 { order: 1; top: 160px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1w432em { left: -464px; order: 3; right: -645px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1a03c20 { bottom: 0px; right: 645px; width: 390px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-12f21sp { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 10px; justify-content: flex-end; order: 2; padding: 24px 24px 64px 24px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1g9fjbe { height: min-content; left: unset; min-height: 400px; order: 0; padding: 0px 0px 40px 0px; position: relative; top: unset; width: 99%; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-44umgd { bottom: unset; left: -156px; right: -151px; top: -17px; width: unset; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-11o3civ { bottom: 108px; left: calc(50.29411764705885% - 159px / 2); top: 246px; width: 159px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-uz2rg9 { bottom: 49px; height: 48px; left: 120px; order: 1; right: 121px; width: unset; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-106pa72 { height: 48px; left: 0px; top: 0px; width: 149px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-15amba7 { gap: 56px; padding: 108px 16px 80px 16px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-he2s85, .framer-AIrcM.framer-v-1qyhh5y .framer-i9wseg { gap: 64px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-56ekkm, .framer-AIrcM.framer-v-1qyhh5y .framer-1kfs3d0 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 48px; justify-content: flex-start; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1w1rgm7-container, .framer-AIrcM.framer-v-1qyhh5y .framer-1l7u04e-container { align-self: unset; width: auto; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-s4kx8o { align-self: unset; gap: 48px; padding: 0px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1jcj5eu, .framer-AIrcM.framer-v-1qyhh5y .framer-3f5fut { width: 80%; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-mlp31j { gap: 56px; padding: 40px 16px 0px 16px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-459i71-container { align-self: unset; width: 320px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1bac0tx, .framer-AIrcM.framer-v-1qyhh5y .framer-1kt9pu2 { align-self: unset; gap: 48px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-10l2kld-container { width: 100%; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-eko2zy { gap: 48px; padding: 120px 16px 48px 16px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1qbynzd { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 40px; justify-content: flex-start; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-f672zx { width: 238px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1hemizy { padding: 0px 16px 0px 16px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1ev8r1u-container { aspect-ratio: 1.7781512605042016 / 1; bottom: unset; height: auto; left: 50%; top: 48%; width: 364px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-1ancuwo-container { aspect-ratio: 1.7781512605042016 / 1; bottom: unset; height: auto; left: 50%; top: 53%; width: 364px; }", ".framer-AIrcM.framer-v-1qyhh5y .framer-15ne3qz-container { aspect-ratio: 1.7781512605042016 / 1; bottom: 1930px; height: auto; left: 50%; width: 364px; }", ...css6, ...css7];
var FramerOGWL3He7k = withCSS9(Component8, css11, "framer-AIrcM");
var OGWL3He7k_default = FramerOGWL3He7k;
FramerOGWL3He7k.displayName = "DJ Page Body";
FramerOGWL3He7k.defaultProps = { height: 200, width: 1200 };
addPropertyControls11(FramerOGWL3He7k, { variant: { options: ["bjl67u45m", "wLTGUA7i2", "cKUOaNNo7"], optionTitles: ["Desktop", "Tablet", "Phone"], title: "Variant", type: ControlType14.Enum } });
addFonts2(FramerOGWL3He7k, [{ explicitInter: true, fonts: [{ cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2", weight: "400" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/5A3Ce6C9YYmCjpQx9M4inSaKU.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/Qx95Xyt0Ka3SGhinnbXIGpEIyP4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/6mJuEAguuIuMog10gGvH5d3cl8.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/xYYWaj7wCU5zSQH0eXvSaS19wo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/otTaNuNpVK4RbdlT7zDDdKvQBA.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/UjlFhCnUjxhNfep4oYBPqnEssyo.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/DolVirEGb34pEXEp8t8FQBSK4.woff2", weight: "500" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F", url: "https://framerusercontent.com/assets/hyOgCu0Xnghbimh0pE8QTvtt2AU.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116", url: "https://framerusercontent.com/assets/NeGmSOXrPBfEFIy5YZeHq17LEDA.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+1F00-1FFF", url: "https://framerusercontent.com/assets/oYaAX5himiTPYuN8vLWnqBbfD2s.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0370-03FF", url: "https://framerusercontent.com/assets/lEJLP4R0yuCaMCjSXYHtJw72M.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF", url: "https://framerusercontent.com/assets/cRJyLNuTJR5jbyKzGi33wU9cqIQ.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD", url: "https://framerusercontent.com/assets/yDtI2UI8XcEg1W2je9XPN3Noo.woff2", weight: "600" }, { cssFamilyName: "Inter", source: "framer", style: "normal", uiFamilyName: "Inter", unicodeRange: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB", url: "https://framerusercontent.com/assets/A0Wcc7NgXMjUuFdquHDrIZpzZw0.woff2", weight: "600" }] }, ...CheckBadgeFonts, ...EnvelopeFonts, ...TagFonts, ...TextRevealFonts, ...YouTubeFonts, ...SmoothScrollFonts, ...getFontsFromSharedStyle2(fonts), ...getFontsFromSharedStyle2(fonts2)], { supportsExplicitInterCodegen: true });
FramerOGWL3He7k.loader = { load: (props, context) => {
  const locale = context.locale;
  return Promise.allSettled([forwardLoader(g7J7gu_d_default, {}, context)]);
} };
var __FramerMetadata__ = { "exports": { "Props": { "type": "tsType", "annotations": { "framerContractVersion": "1" } }, "default": { "type": "reactComponent", "name": "FramerOGWL3He7k", "slots": [], "annotations": { "framerAutoSizeImages": "true", "framerColorSyntax": "true", "framerCanvasComponentVariantDetails": '{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"wLTGUA7i2":{"layout":["fixed","auto"]},"cKUOaNNo7":{"layout":["fixed","auto"]}}}', "framerDisplayContentsDiv": "false", "framerIntrinsicWidth": "1200", "framerIntrinsicHeight": "200", "framerContractVersion": "1", "framerComponentViewportWidth": "true", "framerImmutableVariables": "true" } }, "__FramerMetadata__": { "type": "variable" } } };
export {
  __FramerMetadata__,
  OGWL3He7k_default as default
};
