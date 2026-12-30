#!/usr/bin/env python3
"""Read, change and check Material Maker files (.ptex) as text. Draws nothing, needs only Python 3.

  python ptex.py find  NODES word [word ...]        building blocks whose name fits, with inputs, outputs, settings
  python ptex.py show  file.ptex                    what is in a material
  python ptex.py set   in.ptex out.ptex block.setting=value [...]      change settings, keep everything else
  python ptex.py check NODES file.ptex [...]        unknown blocks, wrong values, broken connections, settings nobody reads

NODES is the folder "nodes" of the Material Maker download (inside the repository: addons/material_maker/nodes).
"""
import json, re, sys
from pathlib import Path

BUILT_IN = {"autoexport", "buffer", "image", "text", "iterate_buffer", "meshmap", "sdf", "ios", "switch", "export", "comment",
            "webcam", "debug", "reroute", "comment_line", "portal", "remote", "graph", "shader", "brush", "material_export", "material"}


def load(path):                                     # Godot accepts a comma before a closing bracket, Python does not
    return json.loads(re.sub(r",(\s*[\]}])", r"\1", Path(path).read_text(encoding="utf-8")))


def repeat(items, key, times):                      # "a#" stands for a1, a2, ... : the marked block is repeated
    marked = [i for i, x in enumerate(items) if "#" in x[key]]
    if not marked:
        return items
    first, last = marked[0], marked[-1] + 1
    block = [{**x, key: x[key].replace("#", str(n))} for n in range(1, times + 1) for x in items[first:last]]
    return items[:first] + block + items[last:]


def describe(node, nodes):
    """(inputs, outputs, settings) of one block, or None when Material Maker builds it in and no file describes it."""
    kind = node.get("type", "")
    source = node if "shader_model" in node or "nodes" in node else None
    if source is None and (nodes / f"{kind}.mmg").exists():
        source = load(nodes / f"{kind}.mmg")
    if source is None:
        return None
    if "shader_model" in source:
        model, times = source["shader_model"], int(node.get("generic_size", source.get("generic_size", 1)))
        outputs = [o.get("type") or next((k for k in ("rgba", "rgb", "f") if k in o), "?") for o in model.get("outputs", [])]
        return (repeat([dict(i) for i in model.get("inputs", [])], "name", times), outputs,
                repeat([dict(p) for p in model.get("parameters", [])], "name", times))
    ends = {n["name"]: n.get("ports", []) for n in source["nodes"] if n.get("type") == "ios"}
    panels = [w for n in source["nodes"] if n.get("type") == "remote" for w in n.get("widgets", [])]
    settings = [{"name": w.get("name", f"param{i}"), "type": "panel"} for i, w in enumerate(panels)]
    settings += [{"name": k, "type": "panel"} for k in source.get("parameters", {}) if k not in {s["name"] for s in settings}]
    return ends.get("gen_inputs", []), [p.get("type", "?") for p in ends.get("gen_outputs", [])], settings


def wrong_value(setting, value):
    kind = setting["type"]
    number = isinstance(value, (int, float)) and not isinstance(value, bool)
    if kind == "enum":
        return not number or not 0 <= value < len(setting["values"])
    if kind == "boolean":
        return not isinstance(value, (bool, int, float))
    if kind == "color":
        return not (isinstance(value, dict) and {"r", "g", "b"} <= value.keys()) and not isinstance(value, str)
    if kind == "gradient":
        return not (isinstance(value, dict) and value.get("points"))
    if kind == "size":
        return not number or value != int(value)
    return kind == "float" and not (number or isinstance(value, str))        # text = a formula such as "$size*2"


def fits(nodes, give, take):                         # Material Maker's own table of value types that convert
    table = {t["name"]: {c["type"] for c in t.get("convert", [])} for t in load(nodes / "io_types.mmt")}
    return give == take or take in table.get(give, ()) or not {give, take} <= table.keys()


def check(graph, nodes, place=""):
    """(faults, settings that the program will silently ignore)"""
    faults, ignored, known = [], [], {}
    if not isinstance(graph.get("nodes"), list):
        return [f"{place}no list of nodes"], []
    for node in graph["nodes"]:
        name, kind = node.get("name"), node.get("type")
        where = f"{place}{name}"
        if name in known:
            faults.append(f"{where}: this name is used twice")
        known[name] = about = describe(node, nodes)
        if about is None and kind not in BUILT_IN and not str(kind).startswith("website:"):
            faults.append(f"{where}: Material Maker knows no block '{kind}'")
        if about:
            settings = {s["name"]: s for s in about[2]}
            for key, value in node.get("parameters", {}).items():
                if key not in settings:
                    ignored.append(f"{where}.{key}")
                elif wrong_value(settings[key], value):
                    faults.append(f"{where}.{key}: {json.dumps(value)[:40]} does not fit a setting of type {settings[key]['type']}")
        if isinstance(node.get("nodes"), list):
            inner = check(node, nodes, where + "/")
            faults, ignored = faults + inner[0], ignored + inner[1]
    taken = {}
    for c in graph.get("connections", []):
        text = f"{place}{c.get('from')}:{c.get('from_port')} to {c.get('to')}:{c.get('to_port')}"
        if c.get("from") not in known or c.get("to") not in known:
            faults.append(f"{text}: one end does not exist")
            continue
        source = (c["from"], c["from_port"])
        if taken.setdefault((c["to"], c["to_port"]), source) != source:
            faults.append(f"{text}: this input already has another source")
        a, b = known[c["from"]], known[c["to"]]
        if a and not c["from_port"] < len(a[1]):
            faults.append(f"{text}: '{c['from']}' has only {len(a[1])} outputs")
        elif b and not c["to_port"] < len(b[0]):
            faults.append(f"{text}: '{c['to']}' has only {len(b[0])} inputs")
        elif a and b:
            give, take = a[1][int(c["from_port"])], b[0][int(c["to_port"])].get("type", "?")
            if not fits(nodes, give, take):
                faults.append(f"{text}: gives '{give}', needs '{take}'")
    return faults, ignored


def main(args):
    if len(args) < 2:
        sys.exit(__doc__)
    job, rest = args[0], args[1:]
    if job == "find":
        for path in sorted(Path(rest[0]).glob("*.mmg")):
            if any(w.lower() in path.stem.lower() for w in rest[1:]):
                about = describe({"type": path.stem}, Path(rest[0]))
                print(path.stem)
                print("   in: ", ", ".join(f"{n} {i['name']} ({i.get('type')})" for n, i in enumerate(about[0])) or "-")
                print("   out:", ", ".join(f"{n} ({o})" for n, o in enumerate(about[1])) or "-")
                for s in about[2]:
                    values = [v["name"] for v in s["values"]] if "values" in s else ""
                    print("   set:", s["name"], s["type"], values or " ".join(f"{k}={s[k]}" for k in ("min", "max", "default") if k in s))
    elif job == "show":
        graph = load(rest[0])
        for n in graph["nodes"]:
            print(n["name"], "|", n.get("type", "own block"), "|", {k: v for k, v in n.get("parameters", {}).items() if not isinstance(v, (dict, list))})
        for c in graph["connections"]:
            print(f"   {c['from']}:{c['from_port']} -> {c['to']}:{c['to_port']}")
    elif job == "set":
        graph = load(rest[0])
        blocks = {n["name"]: n for n in graph["nodes"]}
        for change in rest[2:]:
            target, value = change.split("=", 1)
            block, setting = target.rsplit(".", 1)
            if setting not in blocks[block].get("parameters", {}):
                sys.exit(f"'{block}' has no setting '{setting}' in this file: {', '.join(blocks[block].get('parameters', {})) or 'none'}")
            blocks[block]["parameters"][setting] = json.loads(value)
        Path(rest[1]).write_text(json.dumps(graph, indent="\t"), encoding="utf-8")
        print("written", rest[1])
    elif job == "check":
        bad = 0
        for path in rest[1:]:
            faults, ignored = check(load(path), Path(rest[0]))
            bad += bool(faults)
            print("FAULTY" if faults else "ok    ", path)
            for fault in faults:
                print("   ", fault)
            if ignored:
                print("    ignored settings (misspelled, or left over from an older version):", ", ".join(ignored))
        sys.exit(1 if bad else 0)
    else:
        sys.exit(__doc__)


main(sys.argv[1:])
