#!/usr/bin/env python3
"""PreToolUse: Veroeffentlichen und Bezahltes immer erst beim Nutzer nachfragen.

Bezahldienste laufen ueber eine POSITIVLISTE: Nur reines Lesen geht ohne Frage.
Schutz vor Versehen, nicht vor Absicht. Nach Aenderungen: python3 .claude/hooks/riegel.py --test
"""
import json
import re
import sys

START = r"(?:^|[\n;&|(]\s*)(?:\w+=\S+\s+)*"
UPLOAD = re.compile(START + r"(?:(?:python[\d.]*|py|uv run)\s+(?:-\S+\s+)*)?[\"']?[^\s;&|\"']*upload\.py\b[^\n;|&]*\s--w")
CLOUD = re.compile(START + r"(?:npx\s+(?:-\S+\s+)*)?\S*hyperframes(?:@\S+)?\s+(?:cloud|lambda|cloudrun|publish)\b")
LESEN = re.compile(r"^(?:vidiq_|creative_|agents_|account_|voices_|workspace_)?"
                   r"(?:get|list|show|search|find|balance|estimate|explore|models|jobs?_|before|status|query|read|inspect"
                   r"|\w+_(?:list|get|status|stats|balance|search|poll|quote|explore|display)$"
                   r"|channel_|user_(?:channels|videos)|video_(?:stats|comments|performance|transcript)|transactions)")
# Lesend dem Namen nach, kostet oder aendert aber doch etwas
DOCH = re.compile(r"get_more_tools|find_broll|generate|execute|publish")
TIKTOK_KANAL = "6a8369bcccaf649a67c4b82e"


def pruefe(d):
    n, e = d.get("tool_name", ""), d.get("tool_input") or {}
    if n == "Bash":
        c = e.get("command", "").replace("\\\n", " ")
        c = re.sub(r"<<-?\s*['\"]?(\w+)['\"]?.*?\n\s*\1(?=\n|$)", "", c, flags=re.S)      # Heredoc-Text ist kein Befehl
        if UPLOAD.search(c):
            return "ask", "Veroeffentlichung: braucht die Freigabe des Nutzers."
        if CLOUD.search(c):
            return "ask", "Cloud-Dienst: braucht die Zustimmung des Nutzers."
        return None
    m = re.match(r"mcp__(\w+?)__(.+)", n)
    if not m:
        return None
    dienst, werkzeug = m.groups()
    if dienst == "Buffer":
        roh = json.dumps(e, ensure_ascii=False).lower()
        if werkzeug == "create_post" and (TIKTOK_KANAL in roh or "tiktok" in roh):
            return "deny", "TikTok laedt der Nutzer selbst hoch. Datei an ihn geben."
        if not re.match(r"get_|list_|search_", werkzeug):
            return "ask", "Aendert etwas in Buffer: braucht die Freigabe des Nutzers."
    elif dienst == "huggingface":
        if re.match(r"hf_jobs|hf_sandbox|create_repo|hf_fs_write", werkzeug):
            return "ask", "Kann kosten oder veroeffentlichen: braucht die Zustimmung des Nutzers."
    elif dienst in ("vidiq", "higgsfield", "ElevenLabs"):
        if DOCH.search(werkzeug) or not LESEN.match(werkzeug):
            return "ask", "Kann Credits kosten oder veroeffentlichen: braucht die Zustimmung des Nutzers."
    return None


def test():
    B = lambda c: ("Bash", {"command": c})
    M = lambda n, **k: ("mcp__" + n, k)
    u = "studio/upload.py serien/a 1"
    f = [("deny", M("Buffer__create_post", channelId=TIKTOK_KANAL)), ("ask", M("Buffer__create_post", channelId="x")),
         ("ask", M("Buffer__delete_post")), (None, M("Buffer__list_posts"))]
    f += [("ask", B(c)) for c in (f"cd x && python3 {u} --wirklich", f"python3 -u {u} --wirklich", f"python3 {u} --wirk",
                                  f"python3 {u} \\\n  --wirklich", f"./{u} --wirklich", f"FOO=1 python3 {u} --wirklich",
                                  "npx hyperframes cloud render x")]
    f += [(None, B(c)) for c in (f"python3 {u}", "grep -n 'upload.py --wirklich' wissen/*.md", "npx hyperframes render x",
                                 f"cat > a.md <<'E'\npython3 {u} --wirklich\nE\nls", "git commit -m 'upload.py x --wirklich'")]
    f += [("ask", M(n)) for n in ("higgsfield__generate_video", "higgsfield__gpu_generate", "higgsfield__voice_change",
                                  "higgsfield__apps_invoke", "ElevenLabs__creative_generate_speech", "ElevenLabs__agents_outbound_call",
                                  "vidiq__vidiq_generate_video", "vidiq__vidiq_voiceover_generate", "vidiq__vidiq_update_video",
                                  "vidiq__vidiq_social_post_publish", "huggingface__hf_jobs")]
    f += [(None, M(n)) for n in ("higgsfield__show_generations", "higgsfield__balance", "higgsfield__models_explore",
                                 "ElevenLabs__creative_list_voices", "ElevenLabs__account_get_usage", "vidiq__vidiq_channel_stats",
                                 "vidiq__vidiq_balance", "vidiq__vidiq_job_poll", "huggingface__hf_whoami",
                                 "huggingface__gr1_z_image_turbo_generate", "memory__memory_list")]
    schlecht = [x for x in f if (pruefe({"tool_name": x[1][0], "tool_input": x[1][1]}) or (None,))[0] != x[0]]
    print(f"{len(f) - len(schlecht)}/{len(f)} richtig", *schlecht, sep="\n")
    return bool(schlecht)


if __name__ == "__main__":
    if "--test" in sys.argv:
        sys.exit(test())
    r = pruefe(json.load(sys.stdin))
    if r:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": r[0],
                                                 "permissionDecisionReason": r[1]}}))
