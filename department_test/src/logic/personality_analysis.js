import departmentMap from "../data/departmentMap.json";

// deducing the personality type using the traitCounts
export function getMajorityType(traitCounts) {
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


export function getMinorityType(traitCounts) {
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
export function getDepartmentInfo(mbti) {
  const type = mbti.toUpperCase();
  if (departmentMap[type]) {
    return departmentMap[type];
  } else {
    console.log("Unknown personality type:", mbti);
    return null;
  }
}

