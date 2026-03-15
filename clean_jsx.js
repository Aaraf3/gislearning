const fs = require('fs');
const path = require('path');

const filesToClean = [
  'src/app/academic-learning/msc-geography/[subjectId]/page.tsx',
  'src/app/academic-learning/msc-geography/[subjectId]/quiz/page.tsx'
];

filesToClean.forEach(file => {
  const fullPath = path.join(__dirname, file);
  if (!fs.existsSync(fullPath)) return;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  
  // Strip out stray backticks inside JSX text nodes and attributes that break compilation.
  // NextJS/React strongly dislikes random \` symbols inside braces if they aren't true template literals.
  
  // Specific fix for the Quiz file style strings
  content = content.replace(/style={{ width: \\\`\\\${/g, "style={{ width: `${");
  content = content.replace(/\\}%\` }}/g, "}px` }}");
  content = content.replace(/className={\\`/g, "className={`");
  content = content.replace(/\\`}/g, "`}");
  content = content.replace(/href={\\`\/academic-learning/g, "href={`/academic-learning");
  
  // Specific fix for the Page file href strings
  content = content.replace(/href=\\{\\\`\\/academic-learning\\//g, "href={`/academic-learning/");

  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Cleaned file:', fullPath);
});
