import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

// A large, text-only wordmark; no secondary emblem competes with the name.
const wordmark = [
  "   █████╗  ██╗   ██╗██████╗ ███████╗██╗     ██╗ █████╗ ███╗   ██╗",
  "  ██╔══██╗██║   ██║██╔══██╗██╔════╝██║     ██║██╔══██╗████╗  ██║",
  "  ███████║██║   ██║██████╔╝█████╗  ██║     ██║███████║██╔██╗ ██║",
  "  ██╔══██║██║   ██║██╔══██╗██╔══╝  ██║     ██║██╔══██║██║╚██╗██║",
  "  ██║  ██║╚██████╔╝██║  ██║███████╗███████╗██║██║  ██║██║ ╚████║",
  "  ╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝╚══════╝╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝",
  "  Think clearly. Build deliberately.",
  "",
  "  An AI development agent that sharpens your thinking and judgment,",
  "  so you can make better decisions and build with intent.",
];

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;

    ctx.ui.setHeader((_tui, theme) => ({
      render(width: number): string[] {
        const verticalBalance = Array.from({ length: Math.max(0, Math.floor((24 - wordmark.length) / 2)) }, () => "");
        return [...verticalBalance, ...wordmark].map((line, index) => {
          // Center each line in the available terminal width, clipping first so ANSI stays intact.
          const clipped = line.slice(0, Math.max(0, width));
          const centered = " ".repeat(Math.max(0, Math.floor((width - clipped.length) / 2))) + clipped;
          const wordmarkIndex = index - verticalBalance.length;
          return theme.fg(wordmarkIndex >= 0 && wordmarkIndex < 6 ? "accent" : "muted", centered);
        });
      },
      invalidate() {},
    }));

  });
}
