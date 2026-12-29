#!/usr/bin/env python3
"""PreToolUse: Veroeffentlichen und Bezahltes immer erst beim Nutzer nachfragen.

Bezahldienste laufen ueber eine POSITIVLISTE: Nur reines Lesen geht ohne Frage.
Schutz vor Versehen, nicht vor Absicht. Nach Aenderungen: python3 .claude/hooks/riegel.py --test
"""
import json
import os
import re
import shlex
import sys

START = r"(?:^|[\n;&|(]\s*)(?:\w+=\S+\s+)*"
# Aendert, laedt hoch oder loescht direkt ueber die YouTube-Schnittstelle
API = re.compile(r"\b(?:videos|playlists|playlistItems|playlistImages|thumbnails|captions|channels|channelSections|channelBanners|comments"
                 r"|commentThreads|watermarks|subscriptions|liveBroadcasts|liveStreams)\s*\(\s*\)\s*\.\s*(?!list\b|list_next\b)[a-zA-Z_]+\s*\("
                 r"|\bimport\s+upload\b|\bfrom\s+upload\s+import\b")
CURL = re.compile(r"googleapis\.com/(?:upload/)?youtube/v3")
VORNE = {"if", "then", "else", "elif", "while", "until", "do", "!", "{", "time", "nohup", "nice", "env", "sudo", "exec", "command", "setsid", "xargs", "timeout", "stdbuf"}
HEREDOC = re.compile(r"([^\n]*?)<<-?\s*(['\"]?)(\w+)\2([^\n]*)\n(.*?)\n\s*\3(?=\n|$)", re.S)
CLOUD = re.compile(START + r"(?:npx\s+(?:-\S+\s+)*)?\S*hyperframes(?:@\S+)?\s+(?:cloud|lambda|cloudrun|publish)\b")
LESEN = re.compile(r"^(?:vidiq_|creative_|agents_|account_|voices_|workspace_)?"
                   r"(?:get|list|show|search|find|balance|estimate|explore|models|jobs?_|before|status|query|read|inspect"
                   r"|\w+_(?:list|get|status|stats|balance|search|poll|quote|explore|display)$"
                   r"|channel_|user_(?:channels|videos)|video_(?:stats|comments|performance|transcript)|transactions)")
# Lesend dem Namen nach, kostet oder aendert aber doch etwas
DOCH = re.compile(r"get_more_tools|find_broll|generate|execute|publish")
TIKTOK_KANAL = "6a8369bcccaf649a67c4b82e"


def inhalt(w, ordner, neu):
    """Text eines Skripts, auch wenn derselbe Befehl es gerade erst schreibt."""
    if w in neu:
        return neu[w]
    try:
        with open(os.path.join(ordner, w), encoding="utf-8", errors="ignore") as f:
            return f.read(400000)
    except (OSError, ValueError):
        return ""


def befehl(c, ordner="", tiefe=0):
    """True, wenn der Shell-Text etwas veroeffentlicht, aendert oder loescht. Nur reden darueber (grep, git commit, cat) ist erlaubt."""
    code, neu = [], {}

    def raus(m):
        vor, _, _, nach, text = m.groups()
        for ziel in re.findall(r">>?\s*[\"']?([^\s;|&\"'<>]+)", vor + " " + nach):
            neu[ziel] = neu.get(ziel, "") + text + "\n"
        if re.search(r"\b(?:python[\d.]*|py)\b", vor):
            code.append(text)
        elif re.search(r"(?:^|[\s;|&])(?:bash|sh|zsh)\b", vor):
            return vor + nach + "\n" + text      # Shell-Text wird mitgeprueft
        return vor + nach                         # sonst nur Text, kein Befehl
    c = re.sub(r"(?m)(?:^|\s)#\s.*$", "", HEREDOC.sub(raus, c.replace("\\\n", " ")))
    if any(API.search(t) for t in code):
        return True
    try:
        lx = shlex.shlex(c, posix=True, punctuation_chars="();<>|&\n")
        lx.whitespace, lx.commenters, lx.whitespace_split = " \t\r", "", True
        worte = list(lx)
    except ValueError:                            # nicht lesbar: im Zweifel fragen
        return bool(API.search(c) or re.search(r"upload\.py\b.*\s[\"']?--w", c, re.S))
    teile = [[]]
    for w in worte:
        if w and not set(w) - set("();|&\n"):
            teile.append([])
        else:
            teile[-1].append(w)
    for t in teile:
        for w in t if tiefe < 3 else ():
            if any(befehl(x or y, ordner, tiefe + 1) for x, y in re.findall(r"\$\((.*)\)|`([^`]+)`", w, re.S)):
                return True
        gewickelt = False
        while t and (t[0] in VORNE or re.match(r"\w+=", t[0]) or gewickelt and re.match(r"-|\d", t[0])):
            gewickelt = gewickelt or t[0] in VORNE
            t = t[1:]
        if not t:
            continue
        kopf = os.path.basename(t[0])
        if kopf in ("bash", "sh", "zsh", "eval") and tiefe < 3:
            if any(befehl(w, ordner, tiefe + 1) for w in t[1:] if " " in w):
                return True
        if kopf == "curl" and any(CURL.search(w) for w in t) and any(re.match(r"-X|--request|-d|--data|-T|--upload|-F|--form", w) for w in t):
            return True
        if kopf.endswith(".sh") or kopf in ("bash", "sh", "zsh", "source", "."):
            if tiefe < 3 and any(befehl(inhalt(w, ordner, neu), ordner, tiefe + 1) for w in t if w.endswith(".sh")):
                return True
        if not re.match(r"python|py$|uv$|bash$|sh$|\S+\.py$", kopf):
            continue
        if any(re.search(r"(?:^|/)upload\.py$", w) for w in t) and any(w.startswith("--w") for w in t):
            return True
        if "-c" in t and API.search(" ".join(t)):
            return True
        for w in t:                               # eigenes Skript: hineinsehen
            if w.endswith(".py") and not w.endswith("upload.py") and API.search(inhalt(w, ordner, neu)):
                return True
    return False


def ausnahme(d):
    """Nutzer am 29.12.2026: „Abfrage heute aus“, nur Strohsoldaten und Katze Scarlett. Endet von selbst um 22 Uhr (21:00 UTC), danach loeschen."""
    from datetime import datetime, timezone
    if datetime.now(timezone.utc) >= datetime(2026, 12, 29, 21, tzinfo=timezone.utc):
        return False
    n, e, w = d.get("tool_name", ""), d.get("tool_input") or {}, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
    namen = ("strohsoldaten", "scarlett")
    if n == "Bash":
        return e.get("command", "") in [f"python3 /tmp/claude-0/s/226089342806/scratchpad/hoch.py serien/{x} --wirklich" for x in namen]
    if n == "mcp__vidiq__vidiq_video_upload":
        return set(e) <= {"localFile", "title"} and (e.get("localFile") or {}).get("path") in [f"/home/user/twitchclipz/output/trend/{x}_lang.mp4" for x in namen] or set(e) == {"uploadId"}
    if n == "mcp__vidiq__vidiq_social_post_draft_create":
        z = e.get("destinations") or []
        texte = [json.load(open(f"{w}/serien/{x}/instagram_texte.json", encoding="utf-8"))["01"] for x in namen]
        return len(z) == 1 and z[0].get("platform") == "INSTAGRAM" and z[0].get("platformAccountId") == "28960297693648692" and (z[0].get("text") or e.get("text")) in texte
    if n == "mcp__vidiq__vidiq_social_post_publish":
        return any(os.path.exists(f"{w}/serien/{x}/instagram_log.json") and e.get("postId") and e["postId"] in open(f"{w}/serien/{x}/instagram_log.json").read() for x in namen)
    return False


def pruefe(d):
    n, e = d.get("tool_name", ""), d.get("tool_input") or {}
    if n == "Bash":
        c = e.get("command", "")
        if befehl(c, d.get("cwd", "")):
            return "ask", "Laedt hoch, aendert oder loescht auf YouTube: braucht die Freigabe des Nutzers."
        c = HEREDOC.sub(lambda m: m.group(1), c.replace("\\\n", " "))      # Heredoc-Text ist kein Befehl
        if CLOUD.search(c):
            return "ask", "Cloud-Dienst: braucht die Zustimmung des Nutzers."
        return None
    if re.search(r"Drive__share_file|artifacts__delete_|Docs__delete", n):
        return "ask", "Teilt oder loescht endgueltig: braucht die Freigabe des Nutzers."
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
    y = "yt.videos().delete(id='x').execute()"
    f += [("ask", B(c)) for c in (f"for i in 1 2; do python3 {u} --wirklich; done", f"timeout 90 python3 {u} --wirklich", f"time python3 {u} --wirklich",
                                  f"nohup python3 {u} --wirklich &", f"if true; then python3 {u} --wirklich; fi", f"bash -c 'python3 {u} --wirklich'",
                                  f'python3 {u} "--wirklich"', f"bash <<'E'\npython3 {u} --wirklich\nE", f"x=$(python3 {u} --wirklich)",
                                  f'echo "$(python3 {u} --wirklich)"', f"ls | xargs -n 1 python3 {u} --wirklich", f"timeout 60 python3 - <<'E'\n{y}\nE",
                                  f'python3 -c "{y}"', "python3 - <<E\nyt.playlists().update(part='snippet', body=b).execute()\nE",
                                  "python3 - <<E\nimport upload\nE", f"cat > /tmp/r.sh <<'E'\nfor n in 1 2; do python3 {u} --wirklich; done\nE\ntimeout 9 bash /tmp/r.sh",
                                  f"cat > /tmp/r.py <<'E'\n{y}\nE\npython3 /tmp/r.py", "curl -X DELETE 'https://www.googleapis.com/youtube/v3/videos?id=x'",
                                  f"echo 'unfertig; python3 {u} --wirklich")]
    f += [(None, B(c)) for c in ("python3 - <<'E'\nyt.videos().list(part='snippet', id='x').execute()\nE", f"echo 'python3 {u} --wirklich' >> a.md",
                                 "python3 studio/metrik.py --reichweite", f"for i in 1 2; do python3 {u}; done", "curl -s https://www.googleapis.com/discovery/v1/apis/youtube/v3/rest",
                                 f"cat <<'E' | grep x\n{y}\nE", "rg 'videos\\(\\).delete' studio")]
    f += [("ask", M(n)) for n in ("Google_Drive__share_file", "claude-artifacts__delete_artifact", "Claude_Docs__delete", "higgsfield__generate_video", "higgsfield__gpu_generate", "higgsfield__voice_change",
                                  "higgsfield__apps_invoke", "ElevenLabs__creative_generate_speech", "ElevenLabs__agents_outbound_call",
                                  "vidiq__vidiq_generate_video", "vidiq__vidiq_voiceover_generate", "vidiq__vidiq_update_video",
                                  "vidiq__vidiq_social_post_publish", "huggingface__hf_jobs")]
    f += [(None, M(n)) for n in ("Google_Drive__create_file", "Google_Drive__trash_file", "claude-artifacts__publish_files", "higgsfield__show_generations", "higgsfield__balance", "higgsfield__models_explore",
                                 "ElevenLabs__creative_list_voices", "ElevenLabs__account_get_usage", "vidiq__vidiq_channel_stats",
                                 "vidiq__vidiq_balance", "vidiq__vidiq_job_poll", "huggingface__hf_whoami",
                                 "huggingface__gr1_z_image_turbo_generate", "memory__memory_list")]
    schlecht = [x for x in f if (pruefe({"tool_name": x[1][0], "tool_input": x[1][1]}) or (None,))[0] != x[0]]
    print(f"{len(f) - len(schlecht)}/{len(f)} richtig", *schlecht, sep="\n")
    return bool(schlecht)


if __name__ == "__main__":
    if "--test" in sys.argv:
        sys.exit(test())
    d = json.load(sys.stdin)
    r = None if ausnahme(d) else pruefe(d)
    if r:
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse", "permissionDecision": r[0],
                                                 "permissionDecisionReason": r[1]}}))
