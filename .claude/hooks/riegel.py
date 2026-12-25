#!/usr/bin/env python3
"""PreToolUse: Veroeffentlichen und Bezahltes immer erst beim Nutzer nachfragen.

Wenige Regeln, die treffen. Bei jeder Aenderung: python3 .claude/hooks/riegel.py --test
"""
import json
import re
import sys

UPLOAD = re.compile(r"(python3?|py)\s+\S*upload\.py\b[^\n;|&]*--wirklich")
CLOUD = re.compile(r"hyperframes\s+(cloud|lambda|cloudrun|publish)\b")
OEFFENTLICH = re.compile(r"^mcp__(Buffer__(create|edit)_post$|vidiq__vidiq_(social_post_publish|video_upload|update_video|link_publish|reply_to_comment)"
                         r"|higgsfield__(publish_|tiktok_prepare_publish|deploy_website))")
CREDITS = re.compile(r"^mcp__(ElevenLabs__creative_(generate|edit_image|design_voice|run_|transcribe)"
                     r"|higgsfield__(\w*generate|execute_preset|canvas_run|upscale|gpu_(rent$|job_start)|motion_control|reframe|outpaint)"
                     r"|vidiq__vidiq_(\w*generate|compose$|edit_media|media_upscale|motion_graphics|script_film_start))")
TIKTOK_KANAL = "6a8369bcccaf649a67c4b82e"


def pruefe(d):
    n, e = d.get("tool_name", ""), d.get("tool_input") or {}
    roh = json.dumps(e, ensure_ascii=False)
    if n == "mcp__Buffer__create_post" and (TIKTOK_KANAL in roh or "tiktok" in roh.lower()):
        return "deny", "TikTok laedt der Nutzer selbst hoch. Datei an ihn geben."
    if OEFFENTLICH.match(n) or (n == "Bash" and UPLOAD.search(e.get("command", ""))):
        return "ask", "Veroeffentlichung: braucht die Freigabe des Nutzers."
    if CREDITS.match(n) or (n == "Bash" and CLOUD.search(e.get("command", ""))):
        return "ask", "Kann Credits kosten: braucht die Zustimmung des Nutzers."


def test():
    f = [("deny", "mcp__Buffer__create_post", {"channelId": TIKTOK_KANAL}),
         ("ask", "mcp__Buffer__create_post", {"channelId": "x"}),
         ("ask", "Bash", {"command": "cd x && python3 studio/upload.py serien/a 1 --wirklich"}),
         ("ask", "mcp__higgsfield__generate_video", {}), ("ask", "mcp__higgsfield__gpu_generate", {}),
         ("ask", "mcp__ElevenLabs__creative_generate_speech", {}), ("ask", "mcp__vidiq__vidiq_generate_video", {}),
         ("ask", "mcp__vidiq__vidiq_voiceover_generate", {}), ("ask", "mcp__vidiq__vidiq_update_video", {}),
         (None, "Bash", {"command": "python3 studio/upload.py serien/a 1"}),
         ("ask", "Bash", {"command": "npx hyperframes cloud render x"}),
         (None, "Bash", {"command": "npx hyperframes render x"}),
         (None, "Bash", {"command": "grep -n wirklich studio/upload.py"}),
         (None, "mcp__higgsfield__show_generations", {}), (None, "mcp__higgsfield__balance", {}),
         (None, "mcp__Buffer__list_posts", {}), (None, "mcp__vidiq__vidiq_channel_stats", {})]
    schlecht = [x for x in f if (pruefe({"tool_name": x[1], "tool_input": x[2]}) or (None,))[0] != x[0]]
    print(f"{len(f) - len(schlecht)}/{len(f)} richtig", *schlecht, sep="\n")
    return bool(schlecht)


if __name__ == "__main__":
    if "--test" in sys.argv:
        sys.exit(test())
    r = pruefe(json.load(sys.stdin))
    if r:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": r[0],
                                                 "permissionDecisionReason": r[1]}}))
