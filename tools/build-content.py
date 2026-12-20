"""Regenerate the authored data file after changing the three extra-*.txt files."""
import json
from pathlib import Path
root=Path(__file__).resolve().parent.parent
lessons={}
for line in (root/'extra-lessons.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('#'):
        module=int(line[1:]);lessons[module]=[];continue
    if not line.strip():continue
    title,description,examples,prompt,correct,w1,w2=line.split('|')
    samples=[x.split('~') for x in examples.split(';')]
    assert all(len(x)==3 for x in samples),title
    lessons[module].append(dict(title=title,desc=description,samples=samples,prompt=prompt,correct=correct,wrong=[w1,w2]))
rows=(root/'extra-gloss.txt').read_text(encoding='utf-8').splitlines()
assert all(len(row.split('|'))==13 for row in rows)
titles=(root/'extra-titles.txt').read_text(encoding='utf-8').splitlines()
assert all(len(row.split('|'))==13 for row in titles)
assert {row.split('|')[0] for row in titles} == {item['title'] for rows_ in lessons.values() for item in rows_}
drills={}
for line in (root/'extra-drills.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('#'):
        module=int(line[1:]);drills[module]=[];continue
    if line.strip():
        parts=line.split('|');assert len(parts)==4
        drills[module].append(parts)
order_tasks={}
for line in (root/'extra-order.txt').read_text(encoding='utf-8').splitlines():
    if line.startswith('#'):
        module=int(line[1:]);order_tasks[module]={};continue
    if not line.strip():continue
    number,sentence=line.split('|',1);number=int(number)
    assert 1<=number<=len(lessons[module]) and len(sentence.split())>=3
    assert number not in order_tasks[module]
    order_tasks[module][number]=sentence
content='const extraData = '+json.dumps(lessons,ensure_ascii=False,indent=2)+';\n'
content+='const extraGlossRows = '+json.dumps(rows,ensure_ascii=False)+';\n'
content+='const extraTitleRows = '+json.dumps(titles,ensure_ascii=False)+';\n'
content+='const extraDrills = '+json.dumps(drills,ensure_ascii=False)+';\n'
content+='const extraOrderTasks = '+json.dumps(order_tasks,ensure_ascii=False)+';\n'
(root/'extra-data.js').write_text(content,encoding='utf-8')
