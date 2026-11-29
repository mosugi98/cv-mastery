// Content of the concept webs, one per Core Disease.
// Written in plain, short words on purpose (the Feynman technique: if you cannot say it simply, you do not know it yet).
// Drafted for this study site and NOT clinically reviewed. Check it against the current guidelines before relying on it.
//
// Every web has the same six numbered nodes, always in this order, so a learner meets the same questions for every disease:
//   1 why it happens, 2 what goes wrong inside, 3 what the patient shows,
//   4 how we confirm it, 5 how we treat it, 6 what can go wrong next.
// Keep each phrase to about 33 characters (one line). The study app shows a figure at most about 450 px tall, so a long
// web is shown small: short phrases are what keep the text readable. The topic text below the web has the detail.

import { HEART_FAILURE } from './topics/heart-failure.mjs';
import { ACS } from './topics/acs.mjs';
import { CCS, HYPERTENSION } from './topics/ccs-and-hypertension.mjs';

export const HEADINGS = [
  'Why it happens',
  'What goes wrong inside',
  'What the patient shows',
  'How we confirm it',
  'How we treat it',
  'What can go wrong next',
];

// The first topic of each disease: the same six questions for every disease.
const CORE = [
  {
    id: 'concept-web-heart-failure',
    node: 'heart-failure',
    topicSlug: 'g4-ch1-hf-pathophysiology',
    title: 'Heart failure',
    sentence: 'The heart cannot pump enough blood for what the body needs, or only manages with high pressure building up behind it.',
    picture: 'a tired pump, and a body that keeps asking it to work harder.',
    cards: [
      ['Damaged or overloaded muscle', 'Heart attack, high BP', 'Valve disease, cardiomyopathy', 'Fast rhythms'],
      ['Low output: body senses a drop', 'Adrenaline and RAAS switch on', 'Kidneys keep salt and water', 'More load, weaker: vicious circle'],
      ['Lungs: breathless, crackles', 'Body: swollen legs, high JVP', 'Low output: tired, cold, weak'],
      ['History and examination', 'BNP / NT-proBNP, ECG, X-ray', 'Echo: ejection fraction, cause'],
      ['Diuretic for fluid', 'Low EF: ARNI, beta-blocker, MRA, SGLT2i', 'Treat the cause; ICD/CRT if due'],
      ['Pulmonary oedema, shock', 'Dangerous rhythms', 'Kidney injury, high potassium'],
    ],
    prompts: [
      'Why does fluid in the lungs make you breathless?',
      'Why give a beta-blocker to a weak heart?',
    ],
  },
  {
    id: 'concept-web-acute-coronary-syndrome',
    node: 'acute-coronary-syndrome',
    topicSlug: 'g3-ch1-acs-pathophysiology',
    title: 'Acute coronary syndrome',
    sentence: 'A heart artery suddenly becomes blocked, or nearly blocked, by a blood clot, so heart muscle starts to die.',
    picture: 'a crusty old pipe whose coating cracks, and a clot plugs the gap.',
    cards: [
      ['Years of plaque in the artery', 'Smoking, diabetes, high BP, LDL', 'Family history, age'],
      ['Plaque cracks or erodes', 'Platelets stick, clot forms', 'Flow falls: muscle lacks oxygen', 'If it lasts, cells die'],
      ['Chest pressure to arm or jaw', 'Sweat, nausea, breathlessness', 'May be mild in diabetes, elderly, women'],
      ['ECG: ST elevation = STEMI', 'High-sensitivity troponin', 'No ST rise: NSTEMI if troponin up, else unstable angina'],
      ['STEMI: open the artery fast', 'Aspirin + P2Y12 + anticoagulant', 'NSTE-ACS: angiography by risk', 'After: statin, rehab'],
      ['VF, dangerous rhythms', 'Heart failure, shock', 'Valve muscle or septal rupture'],
    ],
    prompts: [
      'Why can troponin be normal in the first hour or two?',
      'Why does STEMI need the artery opened at once?',
    ],
  },
  {
    id: 'concept-web-chronic-coronary-syndrome',
    node: 'chronic-coronary-syndrome',
    topicSlug: 'ccs-ch1-definition-and-diagnosis',
    title: 'Chronic coronary syndrome',
    sentence: 'The heart arteries are narrowed in a steady way: enough blood at rest, not enough when the heart works harder.',
    picture: 'a kinked garden hose: fine at a trickle, short when you open the tap.',
    cards: [
      ['Stable plaque narrows the artery', 'Or spasm, or tiny-vessel disease', 'Same risk factors as ACS'],
      ['At rest, supply meets demand', 'Effort or stress raises demand', 'Supply falls short: ischaemia'],
      ['Angina on effort, eased by rest', 'Or only breathlessness, tiredness', 'Often normal between episodes'],
      ['Pre-test likelihood first', 'CT angiography or stress imaging', 'Invasive angiography if high risk'],
      ['Ease: beta-blocker, CCB, nitrate', 'Protect: antiplatelet, statin, BP', 'PCI or bypass if symptoms persist'],
      ['Rest pain or worsening = ACS', 'Heart failure after old infarcts', 'Silent ischaemia in diabetes'],
    ],
    prompts: [
      'Why does angina come with effort, go with rest?',
      'Why treat cholesterol when the pain has gone?',
    ],
  },
  {
    id: 'concept-web-hypertension',
    node: 'hypertension',
    topicSlug: 'g10-ch1-epidemiology-and-pathophysiology',
    title: 'Hypertension',
    sentence: 'The pressure in the arteries stays too high, usually with no symptoms, and slowly damages the organs.',
    picture: 'water in a hose: more water, or a narrower hose, means higher pressure.',
    cards: [
      ['BP = blood pumped × tightness', 'Salt, water, sympathetic, RAAS', 'Mostly primary; some secondary'],
      ['Artery walls thicken, stiffen', 'Heart pumps harder: LVH', 'Kidney, brain, eye vessels hurt'],
      ['Usually nothing: silent killer', 'Severe: headache, vision change', 'Damage: retinopathy, albuminuria'],
      ['Office, home, ambulatory BP', 'Check organ damage and risks', 'Look for a secondary cause'],
      ['Lifestyle: salt, weight, exercise', 'ACEi/ARB, CCB, thiazide-like', 'Usually two or more drugs'],
      ['Emergency: high BP + organ damage', 'Lower it in hospital, controlled', 'Long term: stroke, MI, failure'],
    ],
    prompts: [
      'Why can one high clinic reading mislead?',
      'Why does thick heart muscle (LVH) end up weak?',
    ],
  },
  {
    id: 'concept-web-arrhythmias',
    node: 'arrhythmias',
    topicSlug: 'g5-ch2-arrhythmia-mechanisms-and-classification',
    title: 'Arrhythmias',
    sentence: 'The heart’s electrical signal is too fast, too slow, or takes the wrong route, so the beats stop working well.',
    picture: 'an orchestra where the conductor is off the beat, or one player starts their own tune.',
    cards: [
      ['Wiring: SA node, AV node, His, ventricles', 'Fires alone, triggered, or re-entry loop', 'Triggers: ischaemia, K, Mg, drugs'],
      ['Too slow: sinus node, AV block', 'Fast narrow: AF, flutter, SVT', 'Fast wide: VT, VF'],
      ['Palpitations, dizziness, fainting', 'Breathless, chest pain, or none', 'Unstable: low BP, confusion'],
      ['12-lead ECG, rhythm strip', 'Rate, regularity, QRS width, P waves', 'Echo, K, Mg, thyroid'],
      ['Unstable: shock (VF: CPR, defib)', 'Narrow regular: vagal, adenosine', 'AF: rate or rhythm, anticoagulate', 'Slow: atropine, pacing'],
      ['AF: stroke, anticoagulation', 'Wide tachycardia = VT until proven', 'QT-prolonging drugs: torsades'],
    ],
    prompts: [
      'Why does a re-entry loop give a regular rhythm?',
      'Why does adenosine stop SVT but not AF?',
    ],
  },
];

// Every web: the five above first, then one per explanatory topic (files in ./topics/).
// A topic web names its own six steps in `headings` and has the same shape otherwise.
export const WEBS = [...CORE, ...HEART_FAILURE, ...ACS, ...CCS, ...HYPERTENSION];
