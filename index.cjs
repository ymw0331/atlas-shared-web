'use strict';

var react = require('react');
var react$1 = require('@heroui/react');
var nextThemes = require('next-themes');
var jsxRuntime = require('react/jsx-runtime');
var outline = require('@heroicons/react/24/outline');
var agGridReact = require('ag-grid-react');
var agGridCommunity = require('ag-grid-community');

// src/components/theme-toggle.tsx
var SunIcon = () => /* @__PURE__ */ jsxRuntime.jsxs(
  "svg",
  {
    "aria-hidden": "true",
    fill: "none",
    focusable: "false",
    height: "22",
    role: "presentation",
    viewBox: "0 0 24 24",
    width: "22",
    xmlns: "http://www.w3.org/2000/svg",
    children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: "M12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17Z",
          stroke: "currentColor",
          strokeWidth: "1.5"
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: "M12 2V4M12 20V22M4 12H2M22 12H20M19.778 4.223L17.556 6.254M4.222 4.223L6.444 6.254M6.444 17.556L4.222 19.778M19.778 19.777L17.556 17.555",
          stroke: "currentColor",
          strokeLinecap: "round",
          strokeWidth: "1.5"
        }
      )
    ]
  }
);
var MoonIcon = () => /* @__PURE__ */ jsxRuntime.jsx(
  "svg",
  {
    "aria-hidden": "true",
    fill: "none",
    focusable: "false",
    height: "22",
    role: "presentation",
    viewBox: "0 0 24 24",
    width: "22",
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */ jsxRuntime.jsx(
      "path",
      {
        d: "M21.25 12C21.25 14.4533 20.2754 16.806 18.5407 18.5407C16.806 20.2754 14.4533 21.25 12 21.25V22.75C17.937 22.75 22.75 17.937 22.75 12H21.25ZM12 21.25C9.54675 21.25 7.19397 20.2754 5.45926 18.5407C3.72455 16.806 2.75 14.4533 2.75 12H1.25C1.25 17.937 6.063 22.75 12 22.75V21.25ZM2.75 12C2.75 9.54675 3.72455 7.19397 5.45926 5.45926C7.19397 3.72455 9.54675 2.75 12 2.75V1.25C6.063 1.25 1.25 6.063 1.25 12H2.75ZM15.5 14.25C13.975 14.25 12.5125 13.6442 11.4341 12.5659C10.3558 11.4875 9.75 10.025 9.75 8.5H8.25C8.25 10.4228 9.01384 12.2669 10.3735 13.6265C11.7331 14.9862 13.5772 15.75 15.5 15.75V14.25ZM20.425 11.469C19.9133 12.3176 19.191 13.0197 18.3281 13.5069C17.4652 13.9942 16.491 14.2501 15.5 14.25V15.75C16.7494 15.7504 17.9777 15.4279 19.0657 14.8138C20.1537 14.1997 21.0646 13.3148 21.71 12.245L20.425 11.469ZM9.75 8.5C9.74986 7.50903 10.0058 6.53483 10.4931 5.67193C10.9803 4.80902 11.6824 4.08669 12.531 3.575L11.755 2.291C10.6854 2.93628 9.80058 3.84701 9.18649 4.93486C8.57239 6.02271 8.2498 7.25078 8.25 8.5H9.75ZM12 2.75C11.9497 2.74903 11.9002 2.73811 11.8542 2.71785C11.8082 2.6976 11.7666 2.66842 11.732 2.632C11.6898 2.58965 11.6613 2.53568 11.65 2.477C11.646 2.446 11.648 2.356 11.755 2.291L12.531 3.575C13.034 3.271 13.196 2.714 13.137 2.276C13.075 1.821 12.717 1.25 12 1.25V2.75ZM21.71 12.245C21.644 12.352 21.554 12.354 21.523 12.35C21.4643 12.3387 21.4103 12.3102 21.368 12.268C21.3316 12.2334 21.3024 12.1918 21.2821 12.1458C21.2619 12.0998 21.251 12.0503 21.25 12H22.75C22.75 11.283 22.179 10.925 21.724 10.863C21.286 10.804 20.729 10.966 20.425 11.469L21.71 12.245Z",
        fill: "currentColor"
      }
    )
  }
);
function ThemeToggle() {
  const [mounted, setMounted] = react.useState(false);
  const { theme, setTheme } = nextThemes.useTheme();
  react.useEffect(() => {
    setMounted(true);
  }, []);
  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
    } else if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("dark");
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    react$1.Button,
    {
      isIconOnly: true,
      variant: "bordered",
      "aria-label": "Toggle theme",
      onPress: toggleTheme,
      size: "md",
      className: "rounded-full border-default-200",
      children: mounted && (theme === "light" ? /* @__PURE__ */ jsxRuntime.jsx(MoonIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(SunIcon, {}))
    }
  );
}
function NavbarLogoBrand({
  href = "/",
  width = 180,
  height = 32
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(react$1.Link, { href, "aria-label": "ATLAS Group Logo", children: /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      style: {
        width: `${width}px`,
        height: `${height}px`,
        cursor: "pointer"
      },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(AtlasGroupLogo, { className: "h-full w-full dark:hidden" }),
        /* @__PURE__ */ jsxRuntime.jsx(AtlasGroupLogoWhite, { className: "hidden h-full w-full dark:block" })
      ]
    }
  ) });
}
var AtlasGroupLogo = ({ className }) => /* @__PURE__ */ jsxRuntime.jsx(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: "1151.55",
    height: "210.53",
    viewBox: "0 0 1151.55 210.53",
    className,
    children: /* @__PURE__ */ jsxRuntime.jsxs(
      "g",
      {
        id: "ATLAS_Group_Primary_Logo_RGB_CLR_",
        "data-name": "ATLAS Group Primary Logo (RGB_CLR)",
        transform: "translate(-31.51 -31.51)",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_21",
              "data-name": "Path 21",
              d: "M341.55,144.8q0,23.47-17.41,37.65T278,196.62a104.06,104.06,0,0,1-52.45-13.94l11.54-24.12q23.66,12.34,42.28,12.34,27,0,27-21c0-9.63-6.69-16.25-20.14-19.93l-17-4.65c-14.72-4-24.88-10.51-30.32-19.51a44.24,44.24,0,0,1-6.44-23.47c0-14,5.09-25.52,15.38-34.33s23.5-13.28,39.8-13.28q29.85,0,51.35,15.47L324.4,72.35c-13-7.82-25-11.74-35.88-11.74q-9.56,0-15.53,5a15.77,15.77,0,0,0-6,12.72c0,4,1.24,7.11,3.76,9.41s6.94,4.32,13.31,6.09L302.61,99Q341.56,109.6,341.55,144.8Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_22",
              "data-name": "Path 22",
              d: "M473,182a100.42,100.42,0,0,1-52.13,14q-34.83,0-53.53-24-16.72-21.41-16.71-54.88,0-49.41,32.75-71.35c11-7.36,23.71-11.09,38.15-11.09q29.13,0,49.93,18.13L454.7,72.49c-9.92-8.11-20.89-12.21-32.74-12.21-9.48,0-17,2.68-22.59,7.9Q386.1,81.1,386.05,118.79q0,33.18,11.7,44.72,9,8.81,24.66,8.82a38.63,38.63,0,0,0,17.83-3.84V132.8H416.32L412.21,107H473Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_23",
              "data-name": "Path 23",
              d: "M611,193.27H573.62L545.93,139l-27.47,54.23H479.92l48.28-82.38L486.58,39.37h37.88L545.23,80.8l21.08-41.43h37L563.23,108.9Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_37",
              "data-name": "Rectangle 37",
              width: "167.35",
              height: "167.29",
              transform: "translate(31.51 31.51)",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_38",
              "data-name": "Rectangle 38",
              width: "157.63",
              height: "31.51",
              transform: "translate(36.37 36.37)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_39",
              "data-name": "Rectangle 39",
              width: "157.63",
              height: "31.51",
              transform: "translate(36.37 67.88)",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_40",
              "data-name": "Rectangle 40",
              width: "157.63",
              height: "31.52",
              transform: "translate(36.37 99.4)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_41",
              "data-name": "Rectangle 41",
              width: "157.63",
              height: "31.51",
              transform: "translate(36.37 130.91)",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_42",
              "data-name": "Rectangle 42",
              width: "157.63",
              height: "31.52",
              transform: "translate(36.37 162.43)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_24",
              "data-name": "Path 24",
              d: "M744.38,50.4l-8.52,11.75C723,53.4,713.75,49.94,701.54,49.94c-18.42,0-32.93,8.52-39.38,26.71q-6.21,17.63-6.22,40.08c0,20.72,3.92,37.53,11.06,47.89s23.26,16.82,38.23,16.82c9.9,0,18.42-2.08,25.1-6.22V127.09H698.55l-3.69-15.66h53.2v73.69c-11.29,7.37-28.33,12-44.45,12-19.8,0-36.61-6.91-48.59-19.81-13.36-14.51-19.57-34.08-19.57-61.26,0-30.16,7.83-51.81,24.41-66.32,11.28-10.13,24.87-15,41.22-15C717.89,34.74,732.4,40,744.38,50.4Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_25",
              "data-name": "Path 25",
              d: "M770.87,81.26l18-4.84c2.76,6,3.91,9.45,3.91,17v1.62C801,83.33,813.24,76,825,76a21.43,21.43,0,0,1,6.22,1.16l-7.37,19.57a13.92,13.92,0,0,0-5.07-.92,27.32,27.32,0,0,0-19.11,8.29c-5.29,5.29-6.67,8.75-6.67,18.19V194.1H775V106.59C775,93.46,774.09,88.63,770.87,81.26Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_26",
              "data-name": "Path 26",
              d: "M886.93,76.89c19.11,0,31.55,8.74,39.38,20,7.13,10.36,10.59,24,10.59,42.6,0,22.34-5.3,36.39-18,47.44-9,7.83-18.42,11-31.31,11-30.63,0-49.52-23.25-49.52-61C838.1,99.68,856.76,76.89,886.93,76.89Zm-.23,14.74c-10.14,0-19.35,5.06-23.49,12.43-3.69,7.14-5.53,16.35-5.53,29.94,0,16.12,2.76,30.4,7.14,37.53,4.14,6.91,13.36,11.52,23.26,11.52,12,0,21-6.22,24.87-17.27,2.53-7.14,3.45-13.59,3.45-24.88,0-16.11-1.61-26.94-5.29-34.54C906.27,96.23,896.14,91.63,886.7,91.63Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_27",
              "data-name": "Path 27",
              d: "M968,80.34l17.73-3.45v82.44c0,11.28,1.38,15.43,6.68,18.88a26.81,26.81,0,0,0,14.27,4.38c11.29,0,23-8.29,29.25-20.73V80.57l17.74-3v81.3c0,13.12.45,17,2.76,21.42,1.15,2.53,2.07,3.68,5.07,6.44L1050,198.94c-7.6-6.22-10.82-10.82-12.43-18.43-8.76,11.75-20.73,17.5-36.39,17.5-14.51,0-25.79-6-30.17-16.34-2.07-4.38-3-10.37-3-17Z",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_28",
              "data-name": "Path 28",
              d: "M1086.11,79.65l18.65-3.23a75.735,75.735,0,0,1,1.16,14.51v3c9.44-11.06,21.18-16.81,33.85-16.81a40.34,40.34,0,0,1,30.63,14.27c8.52,10.6,12.66,24.64,12.66,45.14,0,18.42-2.76,29-9.21,39.61-8.29,13.36-20.49,21-35.46,21a44.83,44.83,0,0,1-31.55-13.36v54.81l-18,3.45V107.28C1088.87,94.62,1088,85.18,1086.11,79.65Zm20.73,87.51c8.52,9.67,18.42,15,28.09,15,10.6,0,20.27-5.75,24.18-14.27,3.46-7.37,4.84-16.12,4.84-29,0-13.81-1.84-26.25-5.3-32.93-3.68-7.83-12-12.66-21.18-12.66-11.52,0-21.88,5.52-30.63,16.11Z",
              fill: "#0b236b"
            }
          )
        ]
      }
    )
  }
);
var AtlasGroupLogoWhite = ({ className }) => /* @__PURE__ */ jsxRuntime.jsx(
  "svg",
  {
    xmlns: "http://www.w3.org/2000/svg",
    width: "1151.6",
    height: "210.5",
    viewBox: "0 0 1151.6 210.5",
    className,
    children: /* @__PURE__ */ jsxRuntime.jsxs(
      "g",
      {
        id: "ATLAS_Group_Primary_Logo_RGB_reverse_white_",
        "data-name": "ATLAS Group Primary Logo (RGB_reverse white)",
        transform: "translate(-31.5 -31.5)",
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_29",
              "data-name": "Path 29",
              d: "M341.5,144.8c0,15.6-5.8,28.2-17.4,37.7s-27,14.2-46.1,14.2a103.534,103.534,0,0,1-52.4-13.9l11.5-24.1Q260.8,171,279.4,171q27,0,27-21c0-9.6-6.7-16.2-20.1-19.9l-17-4.7c-14.7-4-24.9-10.5-30.3-19.5a44.212,44.212,0,0,1-6.4-23.5c0-14,5.1-25.5,15.4-34.3s23.5-13.3,39.8-13.3q29.85,0,51.4,15.5L324.6,72.5c-13-7.8-25-11.7-35.9-11.7-6.4,0-11.5,1.7-15.5,5a15.817,15.817,0,0,0-6,12.7c0,4,1.2,7.1,3.8,9.4s6.9,4.3,13.3,6.1l18.6,5.2C328.6,106.1,341.6,121.3,341.5,144.8Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_30",
              "data-name": "Path 30",
              d: "M473,182a100.6,100.6,0,0,1-52.1,14c-23.2,0-41.1-8-53.5-24q-16.65-21.45-16.7-54.9,0-49.35,32.8-71.3Q400,34.7,421.6,34.7c19.4,0,36.1,6,49.9,18.1L454.7,72.5c-9.9-8.1-20.9-12.2-32.7-12.2-9.5,0-17,2.7-22.6,7.9-8.8,8.6-13.3,25.5-13.3,50.6q0,33.15,11.7,44.7c6,5.9,14.2,8.8,24.7,8.8a38.824,38.824,0,0,0,17.8-3.8V132.8H416.4L412.3,107H473Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_31",
              "data-name": "Path 31",
              d: "M611,193.3H573.6L545.9,139l-27.5,54.2H479.9l48.3-82.4L486.6,39.3h37.9l20.8,41.4,21.1-41.4h37l-40.1,69.5Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_43",
              "data-name": "Rectangle 43",
              width: "167.4",
              height: "167.3",
              transform: "translate(31.5 31.5)",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_44",
              "data-name": "Rectangle 44",
              width: "157.6",
              height: "31.5",
              transform: "translate(36.4 36.4)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_45",
              "data-name": "Rectangle 45",
              width: "157.6",
              height: "31.5",
              transform: "translate(36.4 67.9)",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_46",
              "data-name": "Rectangle 46",
              width: "157.6",
              height: "31.5",
              transform: "translate(36.4 99.4)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_47",
              "data-name": "Rectangle 47",
              width: "157.6",
              height: "31.5",
              transform: "translate(36.4 130.9)",
              fill: "#0b236b"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "rect",
            {
              id: "Rectangle_48",
              "data-name": "Rectangle 48",
              width: "157.6",
              height: "31.5",
              transform: "translate(36.4 162.4)",
              fill: "#a4dd36"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_32",
              "data-name": "Path 32",
              d: "M744.4,50.4l-8.5,11.8C723,53.4,713.8,50,701.6,50c-18.4,0-32.9,8.5-39.4,26.7-4.1,11.8-6.2,25.1-6.2,40.1,0,20.7,3.9,37.5,11.1,47.9s23.3,16.8,38.2,16.8c9.9,0,18.4-2.1,25.1-6.2V127.2H698.6l-3.7-15.7h53.2v73.7c-11.3,7.4-28.3,12-44.5,12-19.8,0-36.6-6.9-48.6-19.8-13.4-14.5-19.6-34.1-19.6-61.3,0-30.2,7.8-51.8,24.4-66.3,11.3-10.1,24.9-15,41.2-15C717.9,34.7,732.4,40,744.4,50.4Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_33",
              "data-name": "Path 33",
              d: "M770.9,81.3l18-4.8c2.8,6,3.9,9.4,3.9,17V95C801,83.3,813.3,76,825,76a21.976,21.976,0,0,1,6.2,1.2l-7.4,19.6a14.4,14.4,0,0,0-5.1-.9,27.069,27.069,0,0,0-19.1,8.3c-5.3,5.3-6.7,8.8-6.7,18.2v71.8h-18V106.7C775,93.5,774.1,88.6,770.9,81.3Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_34",
              "data-name": "Path 34",
              d: "M886.9,76.9c19.1,0,31.5,8.7,39.4,20,7.1,10.4,10.6,24,10.6,42.6,0,22.3-5.3,36.4-18,47.4-9,7.8-18.4,11-31.3,11-30.6,0-49.5-23.2-49.5-61C838.1,99.7,856.8,76.9,886.9,76.9Zm-.2,14.7c-10.1,0-19.3,5.1-23.5,12.4-3.7,7.1-5.5,16.3-5.5,29.9,0,16.1,2.8,30.4,7.1,37.5,4.1,6.9,13.4,11.5,23.3,11.5,12,0,21-6.2,24.9-17.3,2.5-7.1,3.5-13.6,3.5-24.9,0-16.1-1.6-26.9-5.3-34.5C906.3,96.2,896.1,91.6,886.7,91.6Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_35",
              "data-name": "Path 35",
              d: "M968,80.3l17.7-3.4v82.4c0,11.3,1.4,15.4,6.7,18.9a26.758,26.758,0,0,0,14.3,4.4c11.3,0,23-8.3,29.2-20.7V80.6l17.7-3v81.3c0,13.1.4,17,2.8,21.4,1.2,2.5,2.1,3.7,5.1,6.4L1050,198.9c-7.6-6.2-10.8-10.8-12.4-18.4-8.8,11.8-20.7,17.5-36.4,17.5-14.5,0-25.8-6-30.2-16.3-2.1-4.4-3-10.4-3-17Z",
              fill: "#fff"
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "path",
            {
              id: "Path_36",
              "data-name": "Path 36",
              d: "M1086.1,79.7l18.7-3.2A78.122,78.122,0,0,1,1106,91v3c9.4-11.1,21.2-16.8,33.8-16.8a40.152,40.152,0,0,1,30.6,14.3c8.5,10.6,12.7,24.6,12.7,45.1,0,18.4-2.8,29-9.2,39.6-8.3,13.4-20.5,21-35.5,21a44.862,44.862,0,0,1-31.6-13.4v54.8l-18,3.4V107.3C1088.9,94.6,1088,85.2,1086.1,79.7Zm20.7,87.5c8.5,9.7,18.4,15,28.1,15,10.6,0,20.3-5.8,24.2-14.3,3.5-7.4,4.8-16.1,4.8-29,0-13.8-1.8-26.2-5.3-32.9-3.7-7.8-12-12.7-21.2-12.7-11.5,0-21.9,5.5-30.6,16.1Z",
              fill: "#fff"
            }
          )
        ]
      }
    )
  }
);
function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  confirmColor = "primary",
  isLoading = false
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(react$1.Modal, { isOpen, onClose, children: /* @__PURE__ */ jsxRuntime.jsxs(react$1.ModalContent, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(react$1.ModalHeader, { children: title }),
    /* @__PURE__ */ jsxRuntime.jsx(react$1.ModalBody, { children: /* @__PURE__ */ jsxRuntime.jsx("p", { children: message }) }),
    /* @__PURE__ */ jsxRuntime.jsxs(react$1.ModalFooter, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { variant: "flat", onPress: onClose, isDisabled: isLoading, children: cancelText }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { color: confirmColor, onPress: onConfirm, isLoading, children: confirmText })
    ] })
  ] }) });
}
function AlertModal({
  isOpen,
  onClose,
  title,
  message,
  buttonText = "OK",
  buttonColor = "primary"
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(react$1.Modal, { isOpen, onClose, children: /* @__PURE__ */ jsxRuntime.jsxs(react$1.ModalContent, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(react$1.ModalHeader, { children: title }),
    /* @__PURE__ */ jsxRuntime.jsx(react$1.ModalBody, { children: /* @__PURE__ */ jsxRuntime.jsx("p", { children: message }) }),
    /* @__PURE__ */ jsxRuntime.jsx(react$1.ModalFooter, { children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { color: buttonColor, onPress: onClose, children: buttonText }) })
  ] }) });
}
function Stepper({ steps, currentStep, showFinalStep = true }) {
  const allCompleted = currentStep > steps.length;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center w-full", children: [
    steps.map((step) => {
      const isCompleted = step.id < currentStep;
      const isCurrent = step.id === currentStep;
      return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center flex-1", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: `
                  relative w-8 h-8 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0
                  transition-all duration-300 ease-in-out
                  ${isCompleted ? "bg-primary text-white scale-100" : isCurrent ? "bg-transparent border-2 border-primary text-primary scale-100" : "bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500 scale-95"}
                `,
              children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "relative w-full h-full flex items-center justify-center", children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  "div",
                  {
                    className: `
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-300 ease-in-out
                      ${isCompleted ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-50 -rotate-90"}
                    `,
                    children: /* @__PURE__ */ jsxRuntime.jsx(outline.CheckIcon, { className: "w-5 h-5 stroke-[3]" })
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx(
                  "div",
                  {
                    className: `
                      absolute inset-0 flex items-center justify-center
                      transition-all duration-300 ease-in-out
                      ${isCompleted ? "opacity-0 scale-50 rotate-90" : "opacity-100 scale-100 rotate-0"}
                    `,
                    children: step.id
                  }
                )
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "span",
            {
              className: `
                  text-sm whitespace-nowrap
                  transition-colors duration-300
                  ${isCompleted ? "text-primary font-medium" : isCurrent ? "text-primary font-semibold" : "text-gray-400 dark:text-gray-500"}
                `,
              children: step.label.replace("\n", " ")
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex-1 mx-4", children: /* @__PURE__ */ jsxRuntime.jsx(
          "div",
          {
            className: `
                  h-0.5 w-full transition-colors duration-500 ease-in-out
                  ${isCompleted ? "bg-primary" : "bg-gray-300 dark:bg-gray-600"}
                `
          }
        ) })
      ] }, step.id);
    }),
    showFinalStep && /* @__PURE__ */ jsxRuntime.jsx(react$1.Tooltip, { content: "Done", children: /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        className: `
              relative w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
              transition-all duration-300 ease-in-out cursor-default
              ${allCompleted ? "bg-primary text-white" : "bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500"}
            `,
        children: /* @__PURE__ */ jsxRuntime.jsx(
          outline.CheckIcon,
          {
            className: `w-5 h-5 stroke-[3] transition-all duration-300 ${allCompleted ? "opacity-100" : "opacity-50"}`
          }
        )
      }
    ) })
  ] });
}
function QuantityInput({
  value,
  onChange,
  min = 0,
  max = 99,
  disabled = false
}) {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };
  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center border border-gray-300 dark:border-gray-600 rounded-lg", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      react$1.Button,
      {
        isIconOnly: true,
        size: "sm",
        variant: "light",
        onPress: handleDecrement,
        isDisabled: value <= min || disabled,
        className: "rounded-r-none",
        children: /* @__PURE__ */ jsxRuntime.jsx(outline.MinusIcon, { className: "w-4 h-4" })
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("span", { className: "w-10 text-center text-sm font-medium", children: value }),
    /* @__PURE__ */ jsxRuntime.jsx(
      react$1.Button,
      {
        isIconOnly: true,
        size: "sm",
        variant: "light",
        onPress: handleIncrement,
        isDisabled: value >= max || disabled,
        className: "rounded-l-none",
        children: /* @__PURE__ */ jsxRuntime.jsx(outline.PlusIcon, { className: "w-4 h-4" })
      }
    )
  ] });
}
function HistoryTable({
  history,
  loading,
  emptyMessage = "No history found"
}) {
  const { resolvedTheme } = nextThemes.useTheme();
  const gridTheme = resolvedTheme === "dark" ? agGridCommunity.themeAlpine.withPart(agGridCommunity.colorSchemeDark) : agGridCommunity.themeAlpine;
  const columnDefs = react.useMemo(
    () => [
      { field: "action", headerName: "Action", filter: true, sortable: true, width: 200 },
      { field: "description", headerName: "Description", filter: true, sortable: true, flex: 1 },
      { field: "creater_name", headerName: "By", filter: true, sortable: true, width: 150 },
      {
        field: "create_time",
        headerName: "Date",
        filter: true,
        sortable: true,
        width: 180,
        valueFormatter: (params) => params.value ? new Date(params.value).toLocaleString() : ""
      }
    ],
    []
  );
  const defaultColDef = react.useMemo(
    () => ({
      resizable: true
    }),
    []
  );
  if (loading) {
    return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center py-8", children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Spinner, { size: "md" }) });
  }
  if (history.length === 0) {
    return /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-gray-500 text-center py-8", children: emptyMessage });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    agGridReact.AgGridReact,
    {
      theme: gridTheme,
      rowData: history,
      columnDefs,
      defaultColDef,
      domLayout: "autoHeight",
      enableCellTextSelection: true,
      ensureDomOrder: true
    }
  );
}
function NavbarUserMenu({
  user,
  loginPath = "/identity/auth/login",
  changePasswordPath = "/identity/auth/change-password",
  logoutPath = "/identity/auth/logout"
}) {
  if (!user) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      react$1.Button,
      {
        color: "danger",
        variant: "solid",
        className: "font-bold",
        onPress: () => location.href = loginPath,
        children: "Sign In"
      }
    );
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(react$1.Dropdown, { placement: "bottom-end", children: [
    /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownTrigger, { children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { variant: "bordered", isIconOnly: true, className: "rounded-full border-default-200", children: /* @__PURE__ */ jsxRuntime.jsx(outline.UserCircleIcon, { className: "w-6 h-6" }) }) }),
    /* @__PURE__ */ jsxRuntime.jsxs(react$1.DropdownMenu, { "aria-label": "User menu", children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownSection, { showDivider: true, children: /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownItem, { isReadOnly: true, className: "opacity-100 cursor-default", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "font-semibold", children: user.user_name }) }, "user-info") }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownSection, { showDivider: true, children: /* @__PURE__ */ jsxRuntime.jsx(
        react$1.DropdownItem,
        {
          color: "danger",
          className: "text-danger",
          onPress: () => location.href = logoutPath,
          children: "Sign Out"
        },
        "logout"
      ) }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownSection, { children: /* @__PURE__ */ jsxRuntime.jsx(react$1.DropdownItem, { onPress: () => location.href = changePasswordPath, children: "Change Password" }, "change-password") })
    ] })
  ] });
}
var AuthContext = react.createContext(void 0);
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
    );
    const payload = JSON.parse(jsonPayload);
    return {
      user_id: payload.user_id || "",
      user_name: payload.user_name || "",
      user_status: payload.user_status || "",
      internal: payload.internal ?? false,
      client_id: payload.client_id || "",
      client_name: payload.client_name || "",
      client_group_id: payload.client_group_id || "",
      client_group_name: payload.client_group_name || "",
      roles: payload.roles || {}
    };
  } catch {
    return null;
  }
}
function AuthProvider({ children }) {
  const [user, setUser] = react.useState(null);
  const [accessToken, setAccessToken] = react.useState(null);
  const [isLoading, setIsLoading] = react.useState(true);
  const [isAuthenticated, setIsAuthenticated] = react.useState(false);
  react.useEffect(() => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (token) {
        const parsedUser = parseJwt(token);
        if (parsedUser) {
          setAccessToken(token);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } else {
          sessionStorage.removeItem("access_token");
        }
      }
    } catch (error) {
      console.error("Error in AuthProvider:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const setToken = (token) => {
    const parsedUser = parseJwt(token);
    if (parsedUser) {
      sessionStorage.setItem("access_token", token);
      setAccessToken(token);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  };
  const removeToken = () => {
    sessionStorage.removeItem("access_token");
    setAccessToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex items-center justify-center h-screen", children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Spinner, { size: "lg" }) });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    AuthContext.Provider,
    {
      value: {
        user,
        accessToken,
        isLoading,
        isAuthenticated,
        setToken,
        removeToken
      },
      children
    }
  );
}
function useAuth() {
  const context = react.useContext(AuthContext);
  if (context === void 0) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// src/utils/auth-events.ts
var AuthEventEmitter = class {
  constructor() {
    this.handlers = [];
  }
  on(handler) {
    this.handlers.push(handler);
    return () => this.off(handler);
  }
  off(handler) {
    this.handlers = this.handlers.filter((h) => h !== handler);
  }
  emit() {
    this.handlers.forEach((handler) => handler());
  }
};
var authEvents = new AuthEventEmitter();
function emitUnauthorized() {
  authEvents.emit();
}

// src/utils/token-utils.ts
function getTokenExpiration(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return payload.exp ? payload.exp * 1e3 : null;
  } catch {
    return null;
  }
}
function tokenExpiresWithin(token, minutes) {
  const exp = getTokenExpiration(token);
  if (!exp) return false;
  const threshold = Date.now() + minutes * 60 * 1e3;
  return exp <= threshold;
}

// src/utils/api_utils.ts
async function fetchWithAuth(url, options = {}) {
  const { accessToken, headers, ...restOptions } = options;
  const token = accessToken ?? sessionStorage.getItem("access_token");
  const authHeaders = {
    ...headers
  };
  if (token) {
    authHeaders["Authorization"] = `Bearer ${token}`;
  }
  const response = await fetch(url, {
    ...restOptions,
    headers: authHeaders
  });
  if (response.status === 401) {
    emitUnauthorized();
  }
  return response;
}
function getWithAuth(url, options = {}) {
  return fetchWithAuth(url, { ...options, method: "GET" });
}
function postWithAuth(url, body, options = {}) {
  return fetchWithAuth(url, {
    ...options,
    method: "POST",
    headers: { "Content-Type": "application/json", ...options.headers },
    body: JSON.stringify(body)
  });
}
function putWithAuth(url, body, options = {}) {
  return fetchWithAuth(url, {
    ...options,
    method: "PUT",
    headers: { "Content-Type": "application/json", ...options.headers },
    body: JSON.stringify(body)
  });
}
function deleteWithAuth(url, options = {}) {
  return fetchWithAuth(url, { ...options, method: "DELETE" });
}

// src/lib/config.ts
var API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8001";
var IDENTITY_API_BASE = process.env.NEXT_PUBLIC_IDENTITY_API_BASE || "http://localhost:8001";
var NETWORK_API_BASE = process.env.NEXT_PUBLIC_NETWORK_API_BASE || "http://localhost:8002";
function AuthSessionManager({
  checkIntervalMinutes = 4,
  warningThresholdMinutes = 4,
  idleThresholdMinutes = 4,
  loginPath = "/identity/auth/login"
}) {
  const [showExpiredModal, setShowExpiredModal] = react.useState(false);
  const [showExpiringModal, setShowExpiringModal] = react.useState(false);
  const [isLoading, setIsLoading] = react.useState(false);
  const { accessToken, isAuthenticated, setToken, removeToken } = useAuth();
  const lastActivityRef = react.useRef(Date.now());
  react.useEffect(() => {
    const handleActivity = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener("click", handleActivity);
    return () => window.removeEventListener("click", handleActivity);
  }, []);
  const isUserActive = react.useCallback(() => {
    const idleTime = Date.now() - lastActivityRef.current;
    return idleTime < idleThresholdMinutes * 60 * 1e3;
  }, [idleThresholdMinutes]);
  react.useEffect(() => {
    return authEvents.on(() => setShowExpiredModal(true));
  }, []);
  const redirectToLogin = react.useCallback(() => {
    removeToken();
    location.href = loginPath;
  }, [removeToken, loginPath]);
  const renewToken = react.useCallback(async () => {
    try {
      const response = await postWithAuth(
        `${IDENTITY_API_BASE}/identity/auth/extend-token`,
        {}
      );
      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
      }
    } catch (error) {
      console.error("Failed to renew token:", error);
    }
  }, [setToken]);
  const checkExpiration = react.useCallback(() => {
    if (!accessToken || !isAuthenticated) {
      return;
    }
    const isExpired = tokenExpiresWithin(accessToken, 0);
    if (isExpired) {
      redirectToLogin();
      return;
    }
    const isExpiringSoon = tokenExpiresWithin(accessToken, warningThresholdMinutes);
    if (isExpiringSoon) {
      const userActive = isUserActive();
      if (userActive) {
        renewToken();
      } else {
        setShowExpiringModal(true);
      }
    }
  }, [accessToken, isAuthenticated, warningThresholdMinutes, redirectToLogin, isUserActive, renewToken]);
  react.useEffect(() => {
    if (!isAuthenticated) {
      return;
    }
    checkExpiration();
    const interval = setInterval(
      checkExpiration,
      checkIntervalMinutes * 60 * 1e3
    );
    return () => clearInterval(interval);
  }, [isAuthenticated, checkExpiration, checkIntervalMinutes]);
  const handleExpiredClose = () => {
    setShowExpiredModal(false);
    redirectToLogin();
  };
  const handleExtend = async () => {
    setIsLoading(true);
    try {
      const response = await postWithAuth(
        `${IDENTITY_API_BASE}/identity/auth/extend-token`,
        {}
      );
      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        setShowExpiringModal(false);
      }
    } catch (error) {
      console.error("Failed to extend session:", error);
    } finally {
      setIsLoading(false);
    }
  };
  const handleSignOff = () => {
    setShowExpiringModal(false);
    redirectToLogin();
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      AlertModal,
      {
        isOpen: showExpiredModal,
        onClose: handleExpiredClose,
        title: "Session Expired",
        message: "Your session has expired. Please log in again.",
        buttonText: "OK"
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      ConfirmModal,
      {
        isOpen: showExpiringModal,
        onClose: handleSignOff,
        onConfirm: handleExtend,
        title: "Session Expiring",
        message: "Your session is about to expire. Would you like to extend your session?",
        confirmText: "Extend Session",
        cancelText: "Sign Off",
        isLoading
      }
    )
  ] });
}
function ConfigDetails({ config }) {
  const options = config.options || {};
  const entries = Object.entries(options);
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(react$1.Card, { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardHeader, { className: "bg-gray-100 dark:bg-gray-800 px-4 py-3", children: /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-base font-medium", children: "Config Details" }) }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardBody, { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Entity Type" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.entity_type || "-" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Field Name" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.field_name || "-" })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(react$1.Card, { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardHeader, { className: "bg-gray-100 dark:bg-gray-800 px-4 py-3", children: /* @__PURE__ */ jsxRuntime.jsxs("h2", { className: "text-base font-medium", children: [
        "Options (",
        entries.length,
        ")"
      ] }) }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardBody, { className: "px-4 py-0", children: entries.length > 0 ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "divide-y divide-gray-200 dark:divide-gray-700", children: entries.map(([key, label]) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-2 gap-4 py-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-gray-500 font-mono text-sm break-all", children: key }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm break-words", children: label })
      ] }, key)) }) : /* @__PURE__ */ jsxRuntime.jsx("p", { className: "py-4 text-gray-500", children: "No options configured" }) })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsxs(react$1.Card, { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardHeader, { className: "bg-gray-100 dark:bg-gray-800 px-4 py-3", children: /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-base font-medium", children: "Audit Info" }) }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.CardBody, { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Created By" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.creater_name || "-" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Created At" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.create_time ? new Date(config.create_time).toLocaleString() : "-" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Updated By" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.updater_name || "-" })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Updated At" }),
          /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.update_time ? new Date(config.update_time).toLocaleString() : "-" })
        ] })
      ] }) })
    ] })
  ] });
}
function ConfigDetailDrawer({
  isOpen,
  onClose,
  entityType,
  fieldName,
  apiEndpoint
}) {
  const [config, setConfig] = react.useState(null);
  const [isLoading, setIsLoading] = react.useState(true);
  const fetchConfig = react.useCallback(async () => {
    if (!entityType || !fieldName) return;
    setIsLoading(true);
    try {
      const response = await getWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`);
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
      }
    } catch (error) {
      console.error("Failed to fetch config:", error);
    } finally {
      setIsLoading(false);
    }
  }, [entityType, fieldName, apiEndpoint]);
  react.useEffect(() => {
    if (isOpen && entityType && fieldName) {
      fetchConfig();
    }
  }, [isOpen, entityType, fieldName, fetchConfig]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    react$1.Drawer,
    {
      isOpen,
      onClose,
      placement: "right",
      className: "max-w-6xl",
      hideCloseButton: true,
      children: /* @__PURE__ */ jsxRuntime.jsx(react$1.DrawerContent, { children: isLoading ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center items-center h-full", children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Spinner, { size: "lg" }) }) : config ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(react$1.DrawerHeader, { className: "flex justify-between items-center border-b border-gray-200 dark:border-gray-700", children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold", children: "Config" }),
            /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "text-sm text-gray-500", children: [
              config.entity_type,
              " / ",
              config.field_name
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx(
            react$1.Button,
            {
              isIconOnly: true,
              variant: "light",
              onPress: onClose,
              children: /* @__PURE__ */ jsxRuntime.jsx(outline.XMarkIcon, { className: "w-5 h-5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx(react$1.DrawerBody, { className: "p-4 !block", children: /* @__PURE__ */ jsxRuntime.jsx(ConfigDetails, { config }) })
      ] }) : /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center items-center h-full", children: /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-gray-500", children: "Config not found" }) }) })
    }
  );
}
function ConfigEditDrawer({
  isOpen,
  onClose,
  entityType,
  fieldName,
  onSaved,
  apiEndpoint
}) {
  const [config, setConfig] = react.useState(null);
  const [isLoading, setIsLoading] = react.useState(true);
  const [isSaving, setIsSaving] = react.useState(false);
  const [options, setOptions] = react.useState([]);
  const [alertMessage, setAlertMessage] = react.useState(null);
  const fetchConfig = react.useCallback(async () => {
    if (!entityType || !fieldName) return;
    setIsLoading(true);
    try {
      const response = await getWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`);
      if (response.ok) {
        const data = await response.json();
        setConfig(data);
        const optionRows = Object.entries(data.options || {}).map(([key, value]) => ({
          key,
          value
        }));
        setOptions(optionRows.length > 0 ? optionRows : [{ key: "", value: "" }]);
      }
    } catch (error) {
      console.error("Failed to fetch config:", error);
    } finally {
      setIsLoading(false);
    }
  }, [entityType, fieldName, apiEndpoint]);
  react.useEffect(() => {
    if (isOpen && entityType && fieldName) {
      fetchConfig();
    }
  }, [isOpen, entityType, fieldName, fetchConfig]);
  const handleOptionChange = (index, field, newValue) => {
    const newOptions = [...options];
    newOptions[index][field] = newValue;
    setOptions(newOptions);
  };
  const handleAddRow = () => {
    setOptions([...options, { key: "", value: "" }]);
  };
  const handleDeleteRow = (index) => {
    if (options.length === 1) {
      setOptions([{ key: "", value: "" }]);
      return;
    }
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };
  const handleSave = async () => {
    if (!entityType || !fieldName) return;
    const optionsObject = {};
    options.forEach((row) => {
      if (row.key.trim()) {
        optionsObject[row.key.trim()] = row.value.trim();
      }
    });
    setIsSaving(true);
    try {
      const response = await putWithAuth(`${apiEndpoint}/${entityType}/${fieldName}`, {
        entity_type: entityType,
        field_name: fieldName,
        options: optionsObject
      });
      if (response.ok) {
        onSaved?.();
        onClose();
      } else {
        const error = await response.json();
        setAlertMessage(error.detail || "Failed to update config");
      }
    } catch (error) {
      console.error("Failed to update config:", error);
      setAlertMessage("Failed to update config");
    } finally {
      setIsSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      react$1.Drawer,
      {
        isOpen,
        onClose,
        placement: "right",
        className: "max-w-6xl",
        hideCloseButton: true,
        children: /* @__PURE__ */ jsxRuntime.jsx(react$1.DrawerContent, { children: isLoading ? /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center items-center h-full", children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Spinner, { size: "lg" }) }) : config ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
          /* @__PURE__ */ jsxRuntime.jsxs(react$1.DrawerHeader, { className: "flex justify-between items-center border-b border-gray-200 dark:border-gray-700", children: [
            /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-xl font-semibold", children: "Edit Config" }),
              /* @__PURE__ */ jsxRuntime.jsxs("p", { className: "text-sm text-gray-500", children: [
                config.entity_type,
                " / ",
                config.field_name
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsx(
              react$1.Button,
              {
                isIconOnly: true,
                variant: "light",
                onPress: onClose,
                children: /* @__PURE__ */ jsxRuntime.jsx(outline.XMarkIcon, { className: "w-5 h-5" })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs(react$1.DrawerBody, { className: "p-4 !block", children: [
            /* @__PURE__ */ jsxRuntime.jsxs(react$1.Card, { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntime.jsx(react$1.CardHeader, { className: "bg-gray-100 dark:bg-gray-800 px-4 py-3", children: /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-base font-medium", children: "Config Details" }) }),
              /* @__PURE__ */ jsxRuntime.jsx(react$1.CardBody, { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Entity Type" }),
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.entity_type || "-" })
                ] }),
                /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-gray-500 mb-1", children: "Field Name" }),
                  /* @__PURE__ */ jsxRuntime.jsx("p", { className: "font-medium", children: config.field_name || "-" })
                ] })
              ] }) })
            ] }),
            /* @__PURE__ */ jsxRuntime.jsxs(react$1.Card, { className: "mb-4", children: [
              /* @__PURE__ */ jsxRuntime.jsx(react$1.CardHeader, { className: "bg-gray-100 dark:bg-gray-800 px-4 py-3", children: /* @__PURE__ */ jsxRuntime.jsx("h2", { className: "text-base font-medium", children: "Options" }) }),
              /* @__PURE__ */ jsxRuntime.jsxs(react$1.CardBody, { className: "px-4 py-4", children: [
                /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-[1fr_1fr_auto] gap-3 text-sm font-medium text-gray-500 mb-3", children: [
                  /* @__PURE__ */ jsxRuntime.jsx("span", { children: "Key" }),
                  /* @__PURE__ */ jsxRuntime.jsx("span", { children: "Value" }),
                  /* @__PURE__ */ jsxRuntime.jsx("span", { className: "w-10" })
                ] }),
                /* @__PURE__ */ jsxRuntime.jsx("div", { className: "divide-y divide-gray-200 dark:divide-gray-700", children: options.map((option, index) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-[1fr_1fr_auto] gap-3 items-start py-3 first:pt-0", children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    react$1.Textarea,
                    {
                      size: "sm",
                      minRows: 1,
                      placeholder: "e.g. key",
                      value: option.key,
                      onChange: (e) => handleOptionChange(index, "key", e.target.value)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    react$1.Textarea,
                    {
                      size: "sm",
                      minRows: 1,
                      placeholder: "e.g. value",
                      value: option.value,
                      onChange: (e) => handleOptionChange(index, "value", e.target.value)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    react$1.Button,
                    {
                      isIconOnly: true,
                      size: "sm",
                      variant: "flat",
                      color: "danger",
                      onPress: () => handleDeleteRow(index),
                      children: /* @__PURE__ */ jsxRuntime.jsx(outline.TrashIcon, { className: "w-4 h-4" })
                    }
                  )
                ] }, index)) }),
                /* @__PURE__ */ jsxRuntime.jsx(
                  react$1.Button,
                  {
                    size: "sm",
                    color: "primary",
                    variant: "flat",
                    startContent: /* @__PURE__ */ jsxRuntime.jsx(outline.PlusIcon, { className: "w-4 h-4" }),
                    onPress: handleAddRow,
                    className: "mt-4 w-fit",
                    children: "Add Row"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntime.jsxs(react$1.DrawerFooter, { className: "border-t border-gray-200 dark:border-gray-700", children: [
            /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { variant: "flat", onPress: onClose, children: "Cancel" }),
            /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { color: "primary", onPress: handleSave, isLoading: isSaving, children: "Save Changes" })
          ] })
        ] }) : /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex justify-center items-center h-full", children: /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-gray-500", children: "Config not found" }) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      AlertModal,
      {
        isOpen: !!alertMessage,
        onClose: () => setAlertMessage(null),
        title: "Error",
        message: alertMessage || "",
        buttonColor: "danger"
      }
    )
  ] });
}
var OptionsCellRenderer = (params) => {
  const options = params.value;
  if (!options || Object.keys(options).length === 0) return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-gray-400", children: "No options" });
  const entries = Object.entries(options);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "space-x-1", children: [
    entries.slice(0, 3).map(([key, label]) => /* @__PURE__ */ jsxRuntime.jsx(react$1.Chip, { size: "sm", variant: "flat", children: label }, key)),
    entries.length > 3 && /* @__PURE__ */ jsxRuntime.jsxs(react$1.Chip, { size: "sm", variant: "flat", color: "default", children: [
      "+",
      entries.length - 3,
      " more"
    ] })
  ] });
};
function ConfigsPage({ apiEndpoint }) {
  const [isClient, setIsClient] = react.useState(false);
  const [rowData, setRowData] = react.useState([]);
  const [loading, setLoading] = react.useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = react.useState(false);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = react.useState(false);
  const [selectedEntityType, setSelectedEntityType] = react.useState(void 0);
  const [selectedFieldName, setSelectedFieldName] = react.useState(void 0);
  const { resolvedTheme } = nextThemes.useTheme();
  const handleViewConfig = react.useCallback((entityType, fieldName) => {
    setSelectedEntityType(entityType);
    setSelectedFieldName(fieldName);
    setIsDrawerOpen(true);
  }, []);
  const handleCloseDrawer = react.useCallback(() => {
    setIsDrawerOpen(false);
    setSelectedEntityType(void 0);
    setSelectedFieldName(void 0);
  }, []);
  const handleEditConfig = react.useCallback((entityType, fieldName) => {
    setSelectedEntityType(entityType);
    setSelectedFieldName(fieldName);
    setIsEditDrawerOpen(true);
  }, []);
  const handleCloseEditDrawer = react.useCallback(() => {
    setIsEditDrawerOpen(false);
    setSelectedEntityType(void 0);
    setSelectedFieldName(void 0);
  }, []);
  const fetchConfigs = react.useCallback(async () => {
    try {
      const response = await getWithAuth(`${apiEndpoint}/`);
      if (response.ok) {
        const data = await response.json();
        setRowData(data);
      }
    } catch (error) {
      console.error("Failed to fetch configs:", error);
    } finally {
      setLoading(false);
    }
  }, [apiEndpoint]);
  react.useEffect(() => {
    setIsClient(true);
    fetchConfigs();
  }, [fetchConfigs]);
  const ActionsCellRenderer = react.useCallback((params) => {
    const data = params.data;
    if (!data) return null;
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "h-full flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntime.jsx(react$1.Tooltip, { content: "View", delay: 1e3, children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { isIconOnly: true, size: "sm", variant: "flat", color: "primary", onPress: () => handleViewConfig(data.entity_type, data.field_name), children: /* @__PURE__ */ jsxRuntime.jsx(outline.EyeIcon, { className: "w-4 h-4" }) }) }),
      /* @__PURE__ */ jsxRuntime.jsx(react$1.Tooltip, { content: "Edit", delay: 1e3, children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Button, { isIconOnly: true, size: "sm", variant: "flat", color: "warning", onPress: () => handleEditConfig(data.entity_type, data.field_name), children: /* @__PURE__ */ jsxRuntime.jsx(outline.PencilSquareIcon, { className: "w-4 h-4" }) }) })
    ] });
  }, [handleViewConfig, handleEditConfig]);
  const gridTheme = resolvedTheme === "dark" ? agGridCommunity.themeAlpine.withPart(agGridCommunity.colorSchemeDark) : agGridCommunity.themeAlpine;
  const columnDefs = react.useMemo(() => [
    { headerName: "Actions", cellRenderer: ActionsCellRenderer, width: 120, minWidth: 120, maxWidth: 120, flex: 0, resizable: false, sortable: false, filter: false, cellClass: "pt-1" },
    { field: "entity_type", headerName: "Entity Type", filter: true, sortable: true, sort: "asc", width: 120 },
    { field: "field_name", headerName: "Field Name", filter: true, sortable: true, width: 150 },
    { field: "options", headerName: "Options", cellRenderer: OptionsCellRenderer, filter: false, sortable: false, width: 300, autoHeight: true },
    { field: "update_time", headerName: "Last Updated", filter: true, sortable: true, width: 180, valueFormatter: (params) => params.value ? new Date(params.value).toLocaleString() : "" }
  ], [ActionsCellRenderer]);
  const defaultColDef = react.useMemo(() => ({
    flex: 1,
    minWidth: 80,
    resizable: true
  }), []);
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "h-[calc(100vh-64px)] flex flex-col overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx("h1", { className: "text-2xl font-bold", children: "Settings" }),
      /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-gray-500 text-sm", children: "Manage system configurations" })
    ] }),
    isClient && /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntime.jsx(
      agGridReact.AgGridReact,
      {
        theme: gridTheme,
        rowData,
        columnDefs,
        defaultColDef,
        animateRows: true,
        pagination: true,
        paginationPageSize: 20,
        loading,
        enableCellTextSelection: true,
        ensureDomOrder: true
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsx(
      ConfigDetailDrawer,
      {
        isOpen: isDrawerOpen,
        onClose: handleCloseDrawer,
        entityType: selectedEntityType,
        fieldName: selectedFieldName,
        apiEndpoint
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      ConfigEditDrawer,
      {
        isOpen: isEditDrawerOpen,
        onClose: handleCloseEditDrawer,
        entityType: selectedEntityType,
        fieldName: selectedFieldName,
        onSaved: fetchConfigs,
        apiEndpoint
      }
    )
  ] });
}

// src/lib/colors.ts
var BADGE_BASE_CLASS = "px-2 py-0.5 rounded text-md font-medium";
var BADGE_DEFAULT_COLOR = "bg-gray-100 text-gray-500";
var BADGE_STATUS_COLORS = {
  DRAFT: "bg-gray-100 text-gray-600",
  SUBMITTED: "bg-blue-100 text-blue-600",
  PENDING_APPROVAL: "bg-orange-100 text-orange-600",
  PENDING_1ST_APPROVAL: "bg-amber-100 text-amber-600",
  PENDING_2ND_APPROVAL: "bg-yellow-100 text-yellow-600",
  PENDING_3RD_APPROVAL: "bg-orange-100 text-orange-600",
  PENDING_ATLAS_REVIEW: "bg-blue-100 text-blue-600",
  APPROVED: "bg-green-100 text-green-600",
  REJECTED: "bg-red-100 text-red-600",
  CLOSED: "bg-gray-100 text-gray-500",
  ACTIVE: "bg-green-100 text-green-600",
  INACTIVE: "bg-gray-100 text-gray-500",
  COMPLETED: "bg-green-100 text-green-600",
  IN_PROGRESS: "bg-orange-100 text-orange-600",
  ASSIGNED: "bg-gray-100 text-gray-600"
};
function getStatusStyle(status) {
  return `${BADGE_BASE_CLASS} ${BADGE_STATUS_COLORS[status.toUpperCase().replace(" ", "_")] || BADGE_DEFAULT_COLOR}`;
}

exports.IDENTITY_API_BASE = IDENTITY_API_BASE;
exports.API_BASE = API_BASE;
exports.AlertModal = AlertModal;
exports.AuthProvider = AuthProvider;
exports.AuthSessionManager = AuthSessionManager;
exports.BADGE_BASE_CLASS = BADGE_BASE_CLASS;
exports.BADGE_DEFAULT_COLOR = BADGE_DEFAULT_COLOR;
exports.BADGE_STATUS_COLORS = BADGE_STATUS_COLORS;
exports.NETWORK_API_BASE = NETWORK_API_BASE;
exports.ConfigsPage = ConfigsPage;
exports.ConfirmModal = ConfirmModal;
exports.HistoryTable = HistoryTable;
exports.NavbarLogoBrand = NavbarLogoBrand;
exports.NavbarUserMenu = NavbarUserMenu;
exports.QuantityInput = QuantityInput;
exports.Stepper = Stepper;
exports.ThemeToggle = ThemeToggle;
exports.authEvents = authEvents;
exports.deleteWithAuth = deleteWithAuth;
exports.emitUnauthorized = emitUnauthorized;
exports.fetchWithAuth = fetchWithAuth;
exports.getStatusStyle = getStatusStyle;
exports.getTokenExpiration = getTokenExpiration;
exports.getWithAuth = getWithAuth;
exports.postWithAuth = postWithAuth;
exports.putWithAuth = putWithAuth;
exports.tokenExpiresWithin = tokenExpiresWithin;
exports.useAuth = useAuth;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map