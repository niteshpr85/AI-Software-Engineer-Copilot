import urllib.request
import json
import sys

try:
    req = urllib.request.Request(
        'http://127.0.0.1:8001/generate?prompt=Build+a+simple+Python+calculator',
        method='POST'
    )
    resp = urllib.request.urlopen(req, timeout=120)
    data = json.loads(resp.read())
    with open('test_result.json', 'w') as f:
        json.dump(data, f, indent=2)
    print("SUCCESS")
except Exception as e:
    with open('test_result.json', 'w') as f:
        json.dump({"error": str(e)}, f, indent=2)
    print("FAILED")

