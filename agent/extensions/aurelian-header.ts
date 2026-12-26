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
  "  A development agent that helps you reason through decisions, build with intent,",
  "  and grow your engineering judgment.",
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

    // Remove Pi's built-in status/context footer for a quieter interface.
    ctx.ui.setFooter(() => ({
      render(_width: number): string[] { return []; },
      invalidate() {},
    }));
  });
}
