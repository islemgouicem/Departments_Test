import mbtiMap from '../data/mbtiMap.json';

// converting the answers to counts
export function answersToCounts(answers) {

  // answers format:
  // {
  //  qstID: optionIndex,
  //  qstID: optionIndex,
  //  qstID: optionIndex,
  //  ...
  // }

  // counts formats:
  // {
  //  'E': count,
  //  'I': count,
  //  ...
  // }

  const traitCounts = {
    'E': 0, 'I': 0, 'S': 0, 'N': 0,
    'T': 0, 'F': 0, 'J': 0, 'P': 0
  };

  for (let qstID in answers) {
    const optionIndex = answers[qstID];
    const traits = mbtiMap.questions[(parseInt(qstID) + 1).toString()][optionIndex];
    traits.forEach(trait => {
      traitCounts[trait]++;
    });
  }

  return traitCounts;

}
