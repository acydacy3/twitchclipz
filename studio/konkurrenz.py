#!/usr/bin/env python3
"""konkurrenz.py - kostenlose Konkurrenzzahlen ueber die YouTube-API. Liest nur.

    python3 studio/konkurrenz.py suche "Höhlentaucher Unglück" "cave diving animated"   Ausreisser je Kanal
    python3 studio/konkurrenz.py kanal <Video-ID> ...    alle Shorts des Kanals: auch die, die NICHT liefen

Eine Suche kostet 100 von 10.000 freien Tagespunkten, ein Kanal 4. "suche" zeigt nur Gewinner
(nach Aufrufen sortiert) und beweist nichts; erst "kanal" zeigt Median, Flops und Laengen.
"""
import argparse, re, statistics as st, sys
from datetime import datetime, timedelta, timezone
import metrik


def sek(d):
    m = re.match(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", d)
    return sum(int(x or 0) * f for x, f in zip(m.groups(), (3600, 60, 1))) if m else 0


def hole(res, part, ids):
    out = []
    for i in range(0, len(ids), 50):
        out += res.list(part=part, id=",".join(ids[i:i + 50])).execute().get("items", [])
    return out


def rho(a, b):
    rang = lambda x: [sum(j < i for j in x) + (x.count(i) - 1) / 2 for i in x]
    return st.correlation(rang(a), rang(b))


def aufrufe(v): return int(v["statistics"].get("viewCount", 0))


def suche(yt, begriffe, tage, sprache):
    ab = (datetime.now(timezone.utc) - timedelta(days=tage)).strftime("%Y-%m-%dT00:00:00Z")
    ids = []
    for q in begriffe:
        r = yt.search().list(part="id", q=q, type="video", videoDuration="short", order="viewCount",
                             publishedAfter=ab, relevanceLanguage=sprache, maxResults=30).execute()
        ids += [i["id"]["videoId"] for i in r["items"]]
    v = hole(yt.videos(), "snippet,statistics,contentDetails", list(dict.fromkeys(ids)))
    k = {c["id"]: c["statistics"] for c in hole(yt.channels(), "statistics", list({x["snippet"]["channelId"] for x in v}))}
    print("Aufrufe | mal Kanalschnitt | Abos | Sekunden | ID | Kanal | Titel")
    for x in sorted(v, key=aufrufe, reverse=True)[:40]:
        s = k.get(x["snippet"]["channelId"])
        if s:
            schnitt = int(s["viewCount"]) / max(1, int(s["videoCount"]))
            print(aufrufe(x), f"{aufrufe(x) / max(1, schnitt):.1f}x", s.get("subscriberCount", "?"), sek(x["contentDetails"]["duration"]),
                  x["id"], x["snippet"]["channelTitle"][:24], x["snippet"]["title"][:90], sep=" | ")


def kanal(yt, ids):
    for cid in dict.fromkeys(v["snippet"]["channelId"] for v in hole(yt.videos(), "snippet", ids)):
        c = hole(yt.channels(), "snippet,statistics,contentDetails", [cid])[0]
        r = yt.playlistItems().list(part="contentDetails", playlistId=c["contentDetails"]["relatedPlaylists"]["uploads"], maxResults=50).execute()
        v = [(aufrufe(x), sek(x["contentDetails"]["duration"]), x["snippet"]["publishedAt"][:10], x["snippet"]["title"][:80])
             for x in hole(yt.videos(), "snippet,statistics,contentDetails", [i["contentDetails"]["videoId"] for i in r["items"]])]
        v = sorted((x for x in v if 0 < x[1] <= 180), reverse=True)
        s = c["statistics"]
        print(f"\n## {c['snippet']['title']}: {s.get('subscriberCount', '?')} Abos, {s['viewCount']} Aufrufe, {s['videoCount']} Videos")
        if len(v) < 5:
            print("   zu wenige Shorts fuer einen Vergleich"); continue
        print(f"   letzte {len(v)} Shorts seit {min(x[2] for x in v)}: Median {st.median(x[0] for x in v):.0f} Aufrufe, {st.median(x[1] for x in v):.0f} s; "
              f"Zusammenhang Laenge/Aufrufe {rho([x[1] for x in v], [x[0] for x in v]):.2f}")
        for x in v[:5] + [("...",)] + v[-5:]:
            print("  ", *x)


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("was", choices=["suche", "kanal"]); p.add_argument("werte", nargs="+")
    p.add_argument("--tage", type=int, default=180); p.add_argument("--sprache", default="de")
    a = p.parse_args(); yt = metrik.zugang()[0]
    suche(yt, a.werte, a.tage, a.sprache) if a.was == "suche" else kanal(yt, a.werte)
