import type { CSSProperties } from "react";

const DARK_PERSONA_COLORS: Readonly<Record<string, string>> = Object.freeze({
  "#0057D9": "#6EA8FF",
  "#16823A": "#65D982",
  "#C45100": "#FF9B5C",
  "#6A35C9": "#B895FF",
  "#C62828": "#FF7777",
  "#007C78": "#4DD4CC",
  "#B42373": "#F27AB0",
  "#3949AB": "#8D9BFF",
  "#006B8F": "#58BFE3",
  "#8E24AA": "#D480EE"
});

type PersonaStyle = CSSProperties & {
  "--persona-color": string;
  "--persona-color-dark": string;
};

export function personaThemeStyle(color?: string): PersonaStyle {
  return {
    "--persona-color": color || "#111111",
    "--persona-color-dark": color ? DARK_PERSONA_COLORS[color] || "#ededed" : "#ededed"
  };
}

export const GROUP_DARK_PERSONA_COLORS = Object.freeze(Object.values(DARK_PERSONA_COLORS));
