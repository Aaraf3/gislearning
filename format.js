const fs = require('fs');
const filePath = 'c:/Gis website/src/data/content.ts';
let content = fs.readFileSync(filePath, 'utf8');

// Replace typing
content = content.replace('steps: string[];', 'steps: { title: string; description: string }[];');

const blockStart = content.indexOf('export const softwareTutorials: SoftwareTutorial[] = [');
if (blockStart !== -1) {
    let preBlock = content.slice(0, blockStart);
    let block = content.slice(blockStart);
    
    block = block.replace(/steps:\s*\[(.*?)\]/gs, (match, stepsStr) => {
        if (stepsStr.includes('{ title:')) return match;
        
        let newSteps = [];
        const stringPattern = /'((?:[^'\\]|\\.)*)'/g;
        let sMatch;
        while ((sMatch = stringPattern.exec(stepsStr)) !== null) {
            let s = sMatch[1];
            let cleanS = s.replace(/\\'/g, "'");
            let title = '';
            
            if (cleanS.includes(':')) {
                title = cleanS.split(':')[0].trim();
            } else if (cleanS.includes('—')) {
                title = cleanS.split('—')[0].trim();
            } else {
                let words = cleanS.split(' ');
                title = words.slice(0, 4).join(' ').trim();
                if (words.length > 4) title += '...';
            }
            
            // max length 40
            if (title.length > 40) {
                title = title.substring(0, 37) + '...';
            }
            
            let safeTitle = title.replace(/'/g, "\\'");
            newSteps.push(      {\n        title: '',\n        description: ''\n      });
        }
        
        return 'steps: [\n' + newSteps.join(',\n') + '\n    ]';
    });
    
    fs.writeFileSync(filePath, preBlock + block, 'utf8');
    console.log('Success with node');
} else {
    console.log('No block found');
}
