
// Simple branching logic based on verb pairs mapping to constellations and zodiac names
const pairings = {
  'Read|Talk': ['The Constellation of Flying Ships','The Librarian'],
  'Read|Make': ['The Constellation of Flying Turtles','The Ink Sleeper'],
  'Read|Dream': ['The Constellation of Weighted Feathers','The Phoenix'],
  'Talk|Read': ['The Constellation of Flying Keys','The Chained Thief'],
  'Talk|Make': ['The Constellation of Fleeting Turtles','The Uncertain Armourer'],
  'Talk|Dream': ['The Constellation of Fleeting Feathers','The Ink Sleeper'],
  'Make|Read': ['The Constellation of Weighted Keys','The Unlocker of Space/Time'],
  'Make|Talk': ['The Constellation of Weighted Ships','The Navigator'],
  'Make|Dream': ['The Constellation of Weighted Birds','The Air-Teller'],
  'Dream|Read': ['The Constellation of Lightened Keys','The Hypertext Driftwalker'],
  'Dream|Talk': ['The Constellation of Lightened Ships','The Quixotic Marginalian'],
  'Dream|Make': ['The Constellation of Lightened Turtles','The Uncertain Wanderer'],
};

const verbPrompts = {
  'Read': {prompt:'You are a book cover. What is your title?', choices:['A Lonely Map','An Old Atlas','A Secret Bestiary']},
  'Talk': {prompt:'Who do you listen to—owls or flowers?', choices:['Owls','Flowers']},
  'Make': {prompt:'Origami crane or fortune teller?', choices:['Origami Crane','Fortune Teller']},
  'Dream': {prompt:'The scent of pineapple feels like daydreams. Yes or No?', choices:['Yes','No']}
};

let firstVerb = null;
let secondVerb = null;

const verbsDiv = document.getElementById('verbs');
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const result = document.getElementById('result');
const promptChoices = document.getElementById('promptChoices');
const promptChoices2 = document.getElementById('promptChoices2');
const prompt1 = document.getElementById('prompt1');
const prompt2 = document.getElementById('prompt2');
const constellationName = document.getElementById('constellationName');
const zodiacName = document.getElementById('zodiacName');
const reflection = document.getElementById('reflection');
const restart = document.getElementById('restart');

verbsDiv.addEventListener('click', (e)=>{
  if(e.target.tagName==='BUTTON'){
    firstVerb = e.target.dataset.verb;
    showPrompt1(firstVerb);
    step1.classList.add('hidden');
    step2.classList.remove('hidden');
  }
});

function showPrompt1(verb){
  const info = verbPrompts[verb];
  prompt1.textContent = info.prompt;
  promptChoices.innerHTML = '';
  info.choices.forEach(c=>{
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.dataset.choice = c;
    btn.addEventListener('click', ()=>{
      // map to secondVerb selection heuristically (simple mapping)
      // We'll choose secondVerb based on choice to demonstrate flow
      if(verb==='Read'){
        // map to Talk/Make/Dream slightly by choice
        secondVerb = (c==='A Lonely Map') ? 'Talk' : (c==='An Old Atlas'? 'Make' : 'Dream');
      } else if(verb==='Talk'){
        secondVerb = (c==='Owls') ? 'Read' : 'Dream';
      } else if(verb==='Make'){
        secondVerb = (c==='Origami Crane') ? 'Dream' : 'Read';
      } else if(verb==='Dream'){
        secondVerb = (c==='Yes') ? 'Read' : 'Make';
      }
      step2.classList.add('hidden');
      showPrompt2(secondVerb);
      step3.classList.remove('hidden');
    });
    promptChoices.appendChild(btn);
  });
}

function showPrompt2(verb){
  const info = verbPrompts[verb] || {prompt:'Choose an act', choices:['A','B']};
  prompt2.textContent = info.prompt;
  promptChoices2.innerHTML = '';
  info.choices.forEach(c=>{
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.dataset.choice = c;
    btn.addEventListener('click', ()=>{
      // On final choice, determine pairing
      const key = firstVerb + '|' + verb;
      const pair = pairings[key] || ['Constellation Unknown','The Wanderer'];
      showResult(pair);
      step3.classList.add('hidden');
      result.classList.remove('hidden');
    });
    promptChoices2.appendChild(btn);
  });
}

function showResult(pair){
  constellationName.textContent = pair[0];
  zodiacName.textContent = pair[1];
  reflection.textContent = "You have completed your journey. Take this small sign and the invitation to dream about libraries' futures.";
}

restart.addEventListener('click', ()=>{
  firstVerb = null; secondVerb = null;
  step1.classList.remove('hidden');
  step2.classList.add('hidden');
  step3.classList.add('hidden');
  result.classList.add('hidden');
});
