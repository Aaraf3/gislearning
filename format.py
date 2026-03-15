import re

file_path = r'c:\Gis website\src\data\content.ts'
with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

content = content.replace('steps: string[];', 'steps: { title: string; description: string }[];')

block_start = content.find('export const softwareTutorials: SoftwareTutorial[] = [')
if block_start != -1:
    pre_block = content[:block_start]
    block = content[block_start:]
    
    def replacer(match):
        steps_str = match.group(1)
        if '{ title:' in steps_str:
            return match.group(0)
             
        strings = re.findall(r"'([^'\\]*(?:\\.[^'\\]*)*)'", steps_str)
        
        new_steps = []
        for s in strings:
            clean_s = s.replace("\\'", "\'")
            
            if ':' in clean_s:
                title = clean_s.split(':')[0].strip()
            elif '—' in clean_s:
                title = clean_s.split('—')[0].strip()
            else:
                words = clean_s.split()
                title = ' '.join(words[:4]).strip()
                if len(words) > 4:
                    title += '...'
            
            safe_title = title.replace("'", "\\'")
            
            new_steps.append(f"      {\n        title: '{safe_title}',\n        description: '{s}'\n      }")
            
        return 'steps: [\n' + ',\n'.join(new_steps) + '\n    ]'
    
    new_block = re.sub(r'steps:\s*\[(.*?)\]', replacer, block, flags=re.DOTALL)
    
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(pre_block + new_block)
    print('Done rewriting steps into objects.')
else:
    print('Could not find softwareTutorials block')
