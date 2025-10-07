// deducing the personality type using the traitCounts
function getMajorityType(traitCounts) {
  const pairs = [
    ['E', 'I'],
    ['S', 'N'],
    ['T', 'F'],
    ['J', 'P']
  ];

  let type = '';

  pairs.forEach(([a, b]) => {
    if (traitCounts[a] >= traitCounts[b]) {
      type += a;
    } else {
      type += b;
    }
  });

  return type;
}


function getMinorityType(traitCounts) {
  const pairs = [
    ['E', 'I'],
    ['S', 'N'],
    ['T', 'F'],
    ['J', 'P']
  ];

  let type = '';

  pairs.forEach(([a, b]) => {
    if (traitCounts[a] < traitCounts[b]) {
      type += a;
    } else {
      type += b;
    }
  });

  return type;
}


// mapping mbti => department
// Load the JSON file once
const data = JSON.parse(fs.readFileSync('./data/departmentMap.json', 'utf-8'));

function getDepartmentInfo(mbti) {
  const type = mbti.toUpperCase();
  if (data[type]) {
    return data[type];
  } else {
    console.log("Unknown personality type:", mbti);
    return null;
  }
}

