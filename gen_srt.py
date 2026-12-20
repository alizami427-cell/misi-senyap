"""Generate subtitles_id.srt directly from SRT_LINES in timeline.js so SRT stays 100% synced."""
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))


def fmt_ts(sec):
    ms = int(round(sec * 1000))
    h = ms // 3600000
    m = (ms % 3600000) // 60000
    s = (ms % 60000) // 1000
    r = ms % 1000
    return f"{h:02d}:{m:02d}:{s:02d},{r:03d}"


def main():
    with open(os.path.join(HERE, "timeline.js"), "r", encoding="utf-8") as fp:
        src = fp.read()

    m = re.search(r"export const SRT_LINES\s*=\s*\[(.*?)\];", src, re.S)
    if not m:
        raise RuntimeError("SRT_LINES not found in timeline.js")

    entries = re.findall(r"\{\s*t0:\s*([0-9.]+),\s*t1:\s*([0-9.]+),\s*text:\s*'([^']+)'\s*\}", m.group(1))
    if not entries:
        raise RuntimeError("No entries parsed from SRT_LINES")

    out_path = os.path.join(HERE, "subtitles_id.srt")
    lines = []
    for i, (t0, t1, text) in enumerate(entries, 1):
        lines.append(f"{i}\n{fmt_ts(float(t0))} --> {fmt_ts(float(t1))}\n{text}\n")
    with open(out_path, "w", encoding="utf-8") as fp:
        fp.write("\n".join(lines))
    print(f"Wrote {out_path} ({len(entries)} subtitle lines)")


if __name__ == "__main__":
    main()
