"""Convert public Nobel Prize CSV snapshots and selected Wikidata event rows to JSONL.
Input files are acquired independently; no network or user-data transmission."""
import csv, json, re, sys
from pathlib import Path
from datetime import date
from collections import defaultdict
root=Path(__file__).resolve().parent
def write(name, rows):
    path=root/name
    path.write_text(''.join(json.dumps(x,ensure_ascii=False,separators=(',',':'))+'\n' for x in rows),encoding='utf8')
    print(name,len(rows))
def rows(name):
    with (root/name).open(encoding='utf-8-sig',newline='') as f: return list(csv.DictReader(f))
def precision(raw):
    raw=raw.strip()
    if re.fullmatch(r'[1-9]\d{3}',raw): return raw
    if re.fullmatch(r'[1-9]\d{3}-00-00',raw): return raw[:4]
    if re.fullmatch(r'[1-9]\d{3}-(?:0[1-9]|1[0-2])-00',raw): return raw[:7]
    try:
        if re.fullmatch(r'\d{4}-\d{2}-\d{2}',raw): return date.fromisoformat(raw).isoformat()
    except ValueError: pass
    return None
def d(kind, raw):
    value=precision(raw)
    return {'kind':kind,'date':value} if value else None
awards=defaultdict(list)
for r in rows('nobel-awards.csv'):
    awards[r['laureate_id']].append(r)
people=[]
for r in rows('nobel-laureates.csv'):
    name=r['name'].strip()
    if not name: continue
    aid=r['laureate_id']
    org=r['type']!='person'
    dates=[d('Birth',r['birth_date']),d('Death',r['death_date'])] if not org else []
    dates += [d('Prize year: '+x['category'],x['year']) for x in awards[aid]]
    ref='https://api.nobelprize.org/v1/laureate.json?id='+aid
    desc=('Organisation' if org else 'Person')+' in the Nobel Prize data'
    if r['full_name'] and r['full_name']!=name: desc+='; full name: '+r['full_name']
    people.append({'text':name,'category':'Organisations' if org else 'People','entityId':'nobel:'+aid,'reference':ref,'description':desc,'dates':[v for v in dates if v]})
write('nobel-people.jsonl',people)
prizes=[]
for r in rows('nobel-prizes.csv'):
    if r['awarded'].lower()!='true':continue
    name=('Prize in Economic Sciences' if r['category']=='Economic Sciences' else 'Nobel Prize in '+r['category'])+' '+r['year']
    prizes.append({'text':name,'category':'Historical events','entityId':'nobel-prize:'+r['year']+':'+r['category'],'reference':'https://github.com/datasets/nobel-prizes/blob/main/data/nobel-prizes.csv','description':'Awarded prize; year precision, not a ceremony date.','dates':[d('Prize year',r['year'])]})
write('nobel-events.jsonl',prizes)
celestial=[]
for line in (root/'celestial-source.jsonl').read_text().splitlines():
    r=json.loads(line)
    if r.get('source')!='wikidata' or r.get('category') not in ['solar eclipse','olympics']:continue
    dt=d('Event date (source listing)',r['date'])
    if not dt:continue
    celestial.append({'text':r['event'],'category':'Astronomy' if r['category']=='solar eclipse' else 'Historical events','entityId':'event:'+r['category']+':'+r['date'],'reference':'https://github.com/mneedham/wikipedia-onthisday','description':'Date listed in the Wikidata-derived event dataset; future schedules can change.','dates':[dt]})
write('wikidata-events.jsonl',celestial)
