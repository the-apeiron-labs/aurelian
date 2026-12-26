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
];

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;

    ctx.ui.setHeader((_tui, theme) => ({
      render(width: number): string[] {
        return wordmark.map((line, index) => {
          const styled = theme.fg(index < 6 ? "accent" : "muted", line);
          return styled.length > width ? styled.slice(0, width) : styled;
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
