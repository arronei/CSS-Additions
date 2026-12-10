"""Answers @api questions for the external queries tests. Runs under wptserve.

Options go in the source URL's query; the user agent adds param=... to it:
  token=<uuid>   record the request, so that read=<uuid> returns the list of requests made with that token
  yes=<value>    answer true when the param value, decoded, is <value>, and false otherwise; without it, always true
  status=<code>  respond with this status
  type=<mime>    respond with this Content-Type instead of application/external-query+json
  body=<text>    respond with this body instead of {"result": ...}
  delay=<ms>     wait this long before responding
  cors=none      send no CORS headers (the default allows any origin)
"""
import json
import time
from urllib.parse import parse_qsl


def main(request, response):
    query = request.url_parts.query
    args = dict(parse_qsl(query, keep_blank_values=True))
    stash = request.server.stash

    if "read" in args:
        with stash.lock:
            log = stash.take(args["read"]) or []
            stash.put(args["read"], log)
        return 200, [("Content-Type", "application/json"), ("Cache-Control", "no-store")], json.dumps(log)

    if "token" in args:
        # The param value as sent, before decoding, so that tests can check how it was encoded.
        raw = next((part[len("param="):] for part in query.split("&") if part.startswith("param=")), None)
        header = lambda name: request.headers.get(name, b"").decode("latin-1")
        with stash.lock:
            log = stash.take(args["token"]) or []
            log.append({"param": raw, "accept": header(b"Accept"), "referer": header(b"Referer"),
                        "cookie": header(b"Cookie")})
            stash.put(args["token"], log)

    if "delay" in args:
        time.sleep(int(args["delay"]) / 1000)

    headers = [("Content-Type", args.get("type", "application/external-query+json")), ("Cache-Control", "no-store")]
    if args.get("cors") != "none":
        headers.append(("Access-Control-Allow-Origin", "*"))

    result = args.get("param") == args["yes"] if "yes" in args else True
    return int(args.get("status", 200)), headers, args.get("body", json.dumps({"result": result}))
