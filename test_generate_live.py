import urllib.request, json, time

start = time.time()
req = urllib.request.Request(
    'http://127.0.0.1:8001/generate?prompt=Build+a+simple+Python+calculator',
    method='POST'
)
try:
    resp = urllib.request.urlopen(req, timeout=120)
    data = json.loads(resp.read())
    print('=== GENERATE RESPONSE ===')
    print('Keys:', list(data.keys()))
    print()
    print('--- PLAN (first 300 chars) ---')
    print(data.get('plan','')[:300])
    print()
    print('--- CODE (first 300 chars) ---')
    print(data.get('code','')[:300])
    print()
    print('--- EXPLANATION (first 300 chars) ---')
    print(data.get('explanation','')[:300])
    print()
    print('--- OUTPUT (first 300 chars) ---')
    print(data.get('output','')[:300])
    print()
    print(f'Total time: {time.time()-start:.1f}s')
except Exception as e:
    print('ERROR:', e)

