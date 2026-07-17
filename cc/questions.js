/*
  CHEMRAIL ODYSSEY — OFFICIAL CHEMISTRY QUESTION BANK
  Add future official questions to the appropriate level array below. The game
  keeps five gates playable by cycling only the official questions supplied here.
*/
(function () {
  const OFFICIAL_QUESTION_SETS = {
    1: [
      {
        id: 'l1-q1-matter-definition', level: 1, type: 'fill', title: 'What Is Matter?',
        instruction: 'Complete the definition of matter.',
        content: {
          segments: ['Matter is anything that has ', ' and occupies ', '.'],
          fields: [{ id: 'mass', placeholder: 'first word' }, { id: 'space', placeholder: 'second word' }]
        },
        correctAnswer: { mass: 'mass', space: 'space' },
        acceptedAnswers: { mass: ['mass'], space: ['space'] },
        hint: 'Think about what can be measured and what a substance takes up.',
        explanation: 'Matter is anything that has mass and occupies space. Every substance such as air, water and metals is matter.',
        successMessage: 'The Blossom Railway sign lights up!'
      },
      {
        id: 'l1-q2-pure-or-mixture', level: 1, type: 'sorting', title: 'Pure Substance or Mixture?',
        instruction: 'Sort every item into the correct carriage. Drag, or tap an item then its carriage.',
        draggableItems: [
          { id: 'copper', text: 'Copper' }, { id: 'air', text: 'Air' }, { id: 'salt-water', text: 'Salt water' },
          { id: 'oxygen', text: 'Oxygen' }, { id: 'distilled-water', text: 'Distilled water' }, { id: 'milk', text: 'Milk' }
        ],
        targets: [{ id: 'pure', label: 'Pure Substance' }, { id: 'mixture', label: 'Mixture' }],
        correctAnswer: { copper: 'pure', oxygen: 'pure', 'distilled-water': 'pure', air: 'mixture', 'salt-water': 'mixture', milk: 'mixture' },
        hint: 'A pure substance has only one type of particle.',
        explanation: 'A pure substance has only one type of particle. A mixture contains two or more substances physically combined.',
        successMessage: 'The carriages are organised perfectly!'
      },
      {
        id: 'l1-q3-element-or-compound', level: 1, type: 'matching', title: 'Element or Compound?',
        instruction: 'Match each substance to its category.',
        draggableItems: [
          { id: 'iron', text: 'Iron' }, { id: 'water', text: 'Water' }, { id: 'carbon-dioxide', text: 'Carbon dioxide' },
          { id: 'gold', text: 'Gold' }, { id: 'sodium-chloride', text: 'Sodium chloride' }, { id: 'oxygen', text: 'Oxygen' }
        ],
        targets: [
          { id: 'element-iron', label: 'Element: Iron' }, { id: 'compound-water', label: 'Compound: Water' },
          { id: 'compound-carbon-dioxide', label: 'Compound: Carbon dioxide' }, { id: 'element-gold', label: 'Element: Gold' },
          { id: 'compound-sodium-chloride', label: 'Compound: Sodium chloride' }, { id: 'element-oxygen', label: 'Element: Oxygen' }
        ],
        correctAnswer: { iron: 'element-iron', water: 'compound-water', 'carbon-dioxide': 'compound-carbon-dioxide', gold: 'element-gold', 'sodium-chloride': 'compound-sodium-chloride', oxygen: 'element-oxygen' },
        hint: 'Elements contain one type of atom. Compounds contain atoms of different elements bonded together.',
        explanation: 'Elements contain only one type of atom. Compounds contain atoms of different elements chemically bonded.',
        successMessage: 'Classification complete!'
      },
      {
        id: 'l1-q4-homogeneous-or-heterogeneous', level: 1, type: 'sorting', title: 'Mixture Detective',
        instruction: 'Sort the mixtures by whether their composition is uniform.',
        draggableItems: [
          { id: 'air', text: 'Air' }, { id: 'salt-solution', text: 'Salt solution' }, { id: 'brass', text: 'Brass' },
          { id: 'oil-water', text: 'Oil and water' }, { id: 'sand-water', text: 'Sand and water' }, { id: 'granite', text: 'Granite' }
        ],
        targets: [{ id: 'homogeneous', label: 'Homogeneous' }, { id: 'heterogeneous', label: 'Heterogeneous' }],
        correctAnswer: { air: 'homogeneous', 'salt-solution': 'homogeneous', brass: 'homogeneous', 'oil-water': 'heterogeneous', 'sand-water': 'heterogeneous', granite: 'heterogeneous' },
        hint: 'A homogeneous mixture looks the same throughout.',
        explanation: 'Homogeneous mixtures have uniform composition. Heterogeneous mixtures do not.',
        successMessage: 'Your observation skills are sparkling!'
      },
      {
        id: 'l1-q5-classification-chart', level: 1, type: 'dragdrop', title: 'Build the Matter Map',
        instruction: 'Complete the classification chart by dragging every label to its correct branch.',
        draggableItems: [
          { id: 'pure', text: 'Pure Substance' }, { id: 'mixture', text: 'Mixture' }, { id: 'elements', text: 'Elements' },
          { id: 'compounds', text: 'Compounds' }, { id: 'homogeneous', text: 'Homogeneous' }, { id: 'heterogeneous', text: 'Heterogeneous' }
        ],
        targets: [
          { id: 'matter-pure', label: 'Matter → first branch' }, { id: 'matter-mixture', label: 'Matter → second branch' },
          { id: 'pure-elements', label: 'Pure Substance → first branch' }, { id: 'pure-compounds', label: 'Pure Substance → second branch' },
          { id: 'mixture-homogeneous', label: 'Mixture → first branch' }, { id: 'mixture-heterogeneous', label: 'Mixture → second branch' }
        ],
        correctAnswer: { pure: 'matter-pure', mixture: 'matter-mixture', elements: 'pure-elements', compounds: 'pure-compounds', homogeneous: 'mixture-homogeneous', heterogeneous: 'mixture-heterogeneous' },
        hint: 'Start with Matter, then split it into pure substances and mixtures.',
        explanation: 'Matter is divided into pure substances and mixtures. Pure substances are elements or compounds; mixtures are homogeneous or heterogeneous.',
        successMessage: 'The complete Matter Map is on track!'
      }
    ],
    2: [
      {
        id: 'l2-q6-particle-charge-location', level: 2, type: 'matching', title: 'Particle Passport Match',
        instruction: 'Match each particle fact to the correct charge or location.',
        draggableItems: [
          { id: 'proton-charge', text: 'Proton: charge' }, { id: 'neutron-charge', text: 'Neutron: charge' }, { id: 'electron-charge', text: 'Electron: charge' },
          { id: 'proton-location', text: 'Proton: location' }, { id: 'neutron-location', text: 'Neutron: location' }, { id: 'electron-location', text: 'Electron: location' }
        ],
        targets: [
          { id: 'plus-one', label: '+1' }, { id: 'zero', label: '0' }, { id: 'minus-one', label: '−1' },
          { id: 'proton-nucleus', label: 'Nucleus (proton)' }, { id: 'neutron-nucleus', label: 'Nucleus (neutron)' }, { id: 'outside-nucleus', label: 'Outside nucleus' }
        ],
        correctAnswer: { 'proton-charge': 'plus-one', 'neutron-charge': 'zero', 'electron-charge': 'minus-one', 'proton-location': 'proton-nucleus', 'neutron-location': 'neutron-nucleus', 'electron-location': 'outside-nucleus' },
        hint: 'Protons and neutrons are in the nucleus, while electrons are outside it.',
        explanation: 'A proton has charge +1 and is in the nucleus. A neutron has charge 0 and is in the nucleus. An electron has charge −1 and is outside the nucleus.',
        successMessage: 'The atom scanner is calibrated!'
      },
      {
        id: 'l2-q7-carbon-12', level: 2, type: 'atom', title: 'Build Carbon-12',
        instruction: 'Drag particle tokens into the atom builder to make a neutral carbon-12 atom.',
        content: {
          mode: 'particles',
          particles: [{ id: 'protons', text: 'Proton +1' }, { id: 'neutrons', text: 'Neutron 0' }, { id: 'electrons', text: 'Electron −1' }],
          targets: [{ id: 'protons', label: 'Protons' }, { id: 'neutrons', label: 'Neutrons' }, { id: 'electrons', label: 'Electrons' }]
        },
        correctAnswer: { protons: 6, neutrons: 6, electrons: 6 },
        hint: 'Carbon has proton number 6. Neutrons = 12 − 6. A neutral atom has equal protons and electrons.',
        explanation: 'Carbon-12 has 6 protons, 6 neutrons and 6 electrons. Neutrons = 12 − 6.',
        successMessage: 'Carbon-12 is beautifully balanced!'
      },
      {
        id: 'l2-q8-proton-and-nucleon-number', level: 2, type: 'fill', title: 'Atomic Number Clues',
        instruction: 'Complete the statements about proton number and nucleon number.',
        content: {
          segments: ['Proton number represents the number of ', '. Nucleon number represents the total number of ', ' and ', '.'],
          fields: [{ id: 'protons-one', placeholder: 'word' }, { id: 'protons-two', placeholder: 'word' }, { id: 'neutrons', placeholder: 'word' }]
        },
        correctAnswer: { 'protons-one': 'protons', 'protons-two': 'protons', neutrons: 'neutrons' },
        acceptedAnswers: { 'protons-one': ['protons'], 'protons-two': ['protons'], neutrons: ['neutrons'] },
        hint: 'The nucleon number counts particles in the nucleus.',
        explanation: 'Proton number represents the number of protons. Nucleon number represents the total number of protons and neutrons.',
        successMessage: 'Those atomic clues fit perfectly!'
      },
      {
        id: 'l2-q9-sodium-23-table', level: 2, type: 'table', title: 'Sodium-23 Calculation Table',
        instruction: 'Complete the table for a neutral sodium-23 atom, where Z = 11 and A = 23.',
        content: { headers: ['Particle', 'Number'], rows: [['Protons', { id: 'protons' }], ['Neutrons', { id: 'neutrons' }], ['Electrons', { id: 'electrons' }]] },
        correctAnswer: { protons: 11, neutrons: 12, electrons: 11 },
        hint: 'Z gives protons. Neutrons = A − Z. A neutral atom has equal protons and electrons.',
        explanation: 'Sodium-23 has 11 protons, 12 neutrons (23 − 11), and 11 electrons.',
        successMessage: 'Sodium-23 recorded correctly!'
      },
      {
        id: 'l2-q10-magnesium-ion', level: 2, type: 'table', title: 'Magnesium Ion Puzzle',
        instruction: 'A magnesium atom loses two electrons. Complete the ion record.',
        content: {
          headers: ['Ion detail', 'Answer'],
          rows: [['Ion', { id: 'ion', type: 'text', placeholder: 'Mg2+' }], ['Protons', { id: 'protons' }], ['Electrons', { id: 'electrons' }], ['Charge', { id: 'charge', type: 'text', placeholder: '+2' }]]
        },
        correctAnswer: { ion: 'Mg²⁺', protons: 12, electrons: 10, charge: '+2' },
        acceptedAnswers: { ion: ['Mg²⁺', 'Mg2+', 'mg2+', 'mg²⁺'], protons: ['12'], electrons: ['10'], charge: ['+2', '2+'] },
        hint: 'Losing electrons does not change the number of protons.',
        explanation: 'Magnesium has 12 protons. Losing two electrons gives Mg²⁺ with 10 electrons and an overall charge of +2.',
        successMessage: 'The magnesium ion has left the station!'
      }
    ],
    3: [
      {
        id: 'l3-q11-isotope-pairs', level: 3, type: 'matching', title: 'Find the Isotope Pairs',
        instruction: 'Match each isotope to another isotope of the same element.',
        draggableItems: [{ id: 'carbon-12', text: 'Carbon-12' }, { id: 'oxygen-16', text: 'Oxygen-16' }],
        targets: [{ id: 'carbon-14', label: 'Carbon-14' }, { id: 'oxygen-18', label: 'Oxygen-18' }],
        correctAnswer: { 'carbon-12': 'carbon-14', 'oxygen-16': 'oxygen-18' },
        hint: 'Isotopes have the same element name but different nucleon numbers.',
        explanation: 'Isotopes have the same proton number but different nucleon numbers. Carbon-12 and carbon-14 are a pair; oxygen-16 and oxygen-18 are a pair.',
        successMessage: 'The isotope partners found each other!'
      },
      {
        id: 'l3-q12-chlorine-35', level: 3, type: 'table', title: 'Chlorine-35 Calculation',
        instruction: 'Complete the particle table for chlorine-35, where Z = 17.',
        content: { headers: ['Particle', 'Number'], rows: [['Protons', { id: 'protons' }], ['Neutrons', { id: 'neutrons' }], ['Electrons', { id: 'electrons' }]] },
        correctAnswer: { protons: 17, neutrons: 18, electrons: 17 },
        hint: 'Neutrons = 35 − 17. Chlorine-35 is neutral here.',
        explanation: 'Chlorine-35 has 17 protons, 18 neutrons (35 − 17), and 17 electrons.',
        successMessage: 'Chlorine-35 analysis complete!'
      },
      {
        id: 'l3-q13-average-atomic-mass', level: 3, type: 'numeric', title: 'Average Atomic Mass',
        instruction: 'Element X has isotopes of mass 10 (20%) and mass 11 (80%). Calculate its average atomic mass.',
        formula: 'Average atomic mass = Σ(isotopic mass × fractional abundance)',
        content: { unit: 'u' },
        correctAnswer: 10.8,
        acceptedAnswers: [10.8, '10.8'],
        hint: 'Convert the percentages to 0.20 and 0.80, then add the two products.',
        workingSteps: ['(10 × 0.20) + (11 × 0.80)', '= 2.0 + 8.8', '= 10.8 u'],
        explanation: 'Average atomic mass is calculated using isotopic abundance: (10 × 0.20) + (11 × 0.80) = 10.8 u.',
        successMessage: 'Your weighted-average calculation is correct!'
      }
    ],
    4: [
      {
        id: 'l4-q14-mole-formula-match', level: 4, type: 'matching', title: 'Mole Formula Express',
        instruction: 'Match each Mole Concept formula to its meaning.',
        draggableItems: [
          { id: 'moles', text: 'n = m / M' }, { id: 'particles', text: 'N = n × Nₐ' },
          { id: 'molarity', text: 'Molarity = n / V' }, { id: 'molality', text: 'Molality = n / mass of solvent' }
        ],
        targets: [
          { id: 'meaning-moles', label: 'Number of moles' }, { id: 'meaning-particles', label: 'Number of particles' },
          { id: 'meaning-molarity', label: 'Concentration in mol dm⁻³' }, { id: 'meaning-molality', label: 'Concentration in mol kg⁻¹' }
        ],
        correctAnswer: { moles: 'meaning-moles', particles: 'meaning-particles', molarity: 'meaning-molarity', molality: 'meaning-molality' },
        hint: 'Look at the symbol on the left-hand side of each formula.',
        explanation: 'Each formula is used for a different calculation in the Mole Concept.',
        successMessage: 'The Mole Engine display is glowing again!'
      },
      {
        id: 'l4-q15-moles-water', level: 4, type: 'numeric', title: 'Moles in Water',
        instruction: 'Find the number of moles in 36 g of H₂O. The molar mass is 18 g mol⁻¹.',
        formula: 'n = m ÷ M', content: { unit: 'mol' }, correctAnswer: 2, acceptedAnswers: [2, '2.00'],
        hint: 'Divide the given mass by the molar mass.',
        workingSteps: ['n = m ÷ M', 'n = 36 ÷ 18', 'n = 2 mol'],
        explanation: 'Divide the mass by the molar mass: 36 ÷ 18 = 2 mol.',
        successMessage: 'The water calculation flows perfectly!'
      },
      {
        id: 'l4-q16-molecules-carbon-dioxide', level: 4, type: 'numeric', title: 'Molecules in Carbon Dioxide',
        instruction: 'Calculate the number of molecules in 0.5 mol CO₂. Use Nₐ = 6.02 × 10²³ mol⁻¹.',
        formula: 'N = n × Nₐ', content: { unit: 'molecules' }, correctAnswer: 3.01e23, acceptedAnswers: ['3.01e23', '3.01 × 10²³'],
        hint: 'Multiply 0.5 by Avogadro’s Constant.',
        workingSteps: ['N = n × Nₐ', 'N = 0.5 × 6.02 × 10²³', 'N = 3.01 × 10²³ molecules'],
        explanation: 'Multiply the number of moles by Avogadro’s Constant to obtain 3.01 × 10²³ molecules.',
        successMessage: 'A huge molecule count powers the engine!'
      },
      {
        id: 'l4-q17-molarity-order', level: 4, type: 'ordering', title: 'Molarity Route Order',
        instruction: 'Drag the cards into the correct order for a molarity calculation.',
        draggableItems: [
          { id: 'moles', text: 'Number of moles' }, { id: 'volume', text: 'Volume of solution' },
          { id: 'divide', text: 'Divide moles by volume' }, { id: 'unit', text: 'Write answer with unit' }
        ],
        targets: [{ id: 'step-1', label: '1' }, { id: 'step-2', label: '2' }, { id: 'step-3', label: '3' }, { id: 'step-4', label: '4' }],
        correctAnswer: { moles: 'step-1', volume: 'step-2', divide: 'step-3', unit: 'step-4' },
        hint: 'Identify the values before doing the division. The unit comes last.',
        explanation: 'For molarity, identify moles and solution volume, divide moles by volume, then write the answer in mol dm⁻³. Always use solution volume in dm³.',
        successMessage: 'The molarity route is in order!'
      },
      {
        id: 'l4-q18-molarity-nacl', level: 4, type: 'numeric', title: 'Sodium Chloride Molarity',
        instruction: '0.40 mol NaCl is dissolved to make 2 dm³ of solution. Calculate the molarity.',
        formula: 'Molarity = n ÷ V', content: { unit: 'mol dm⁻³' }, correctAnswer: 0.2, acceptedAnswers: [0.2, '0.20'],
        hint: 'Divide 0.40 by 2.',
        workingSteps: ['Molarity = n ÷ V', '= 0.40 ÷ 2', '= 0.20 mol dm⁻³'],
        explanation: 'Molarity equals moles divided by solution volume: 0.40 ÷ 2 = 0.20 mol dm⁻³.',
        successMessage: 'Frozen Summit’s Mole Engine is fully powered!'
      }
    ],
    5: [
      {
        id: 'l5-q19-balance-water', level: 5, type: 'balance', title: 'Balance Water Formation',
        instruction: 'Enter the coefficients to balance H₂ + O₂ → H₂O. Enter 1 when a coefficient is one.',
        content: { coefficients: [{ id: 'h2', label: 'H₂' }, { id: 'o2', label: 'O₂' }, { id: 'h2o', label: 'H₂O' }] },
        correctAnswer: { h2: 2, o2: 1, h2o: 2 },
        hint: 'Balance hydrogen first, then check oxygen.',
        explanation: 'Two H₂ molecules and one O₂ molecule form two H₂O molecules, so atoms are equal on both sides.',
        successMessage: 'The water equation is balanced!'
      },
      {
        id: 'l5-q20-balance-ammonia', level: 5, type: 'balance', title: 'Balance Ammonia Formation',
        instruction: 'Enter the coefficients to balance N₂ + H₂ → NH₃. Enter 1 when a coefficient is one.',
        content: { coefficients: [{ id: 'n2', label: 'N₂' }, { id: 'h2', label: 'H₂' }, { id: 'nh3', label: 'NH₃' }] },
        correctAnswer: { n2: 1, h2: 3, nh3: 2 },
        hint: 'Start by balancing nitrogen, then balance hydrogen.',
        explanation: 'One N₂ reacts with three H₂ to produce two NH₃: N₂ + 3H₂ → 2NH₃.',
        successMessage: 'The ammonia signal is balanced!'
      },
      {
        id: 'l5-q21-mole-ratio-ammonia', level: 5, type: 'numeric', title: 'Ammonia Mole Ratio',
        instruction: 'For N₂ + 3H₂ → 2NH₃, 6 mol H₂ reacts completely. Calculate the amount of NH₃ produced.',
        formula: 'moles of NH₃ = moles of H₂ × 2 ÷ 3', content: { unit: 'mol NH₃' }, correctAnswer: 4,
        hint: 'Use the coefficient ratio 3 mol H₂ : 2 mol NH₃.',
        workingSteps: ['6 × 2 ÷ 3', '= 4 mol NH₃'],
        explanation: 'Use the mole ratio from the balanced equation: 6 × 2 ÷ 3 = 4 mol NH₃.',
        successMessage: 'The mole-ratio train is on schedule!'
      },
      {
        id: 'l5-q22-limiting-reactant', level: 5, type: 'table', title: 'Limiting Reactant Depot',
        instruction: 'For 2H₂ + O₂ → 2H₂O, 5 mol H₂ reacts with 2 mol O₂. Identify the limiting reactant and amount of water produced.',
        content: { headers: ['Result', 'Answer'], rows: [['Limiting reactant', { id: 'limiting', type: 'text', placeholder: 'formula' }], ['Water produced', { id: 'water', placeholder: 'mol' }]] },
        correctAnswer: { limiting: 'O₂', water: 4 }, acceptedAnswers: { limiting: ['O₂', 'O2', 'oxygen'], water: ['4', '4 mol'] },
        hint: '2 mol O₂ needs 4 mol H₂, so compare this with the 5 mol H₂ available.',
        explanation: 'Oxygen is completely used first. Two moles of O₂ produce four moles of H₂O, so O₂ is the limiting reactant.',
        successMessage: 'You found the limiting cargo!'
      },
      {
        id: 'l5-q23-percentage-yield', level: 5, type: 'numeric', title: 'Percentage Yield',
        instruction: 'The theoretical yield is 10 g and the actual yield is 8 g. Calculate the percentage yield.',
        formula: 'Percentage yield = actual yield ÷ theoretical yield × 100', content: { unit: '%' }, correctAnswer: 80,
        hint: 'Calculate 8 ÷ 10, then multiply by 100.',
        workingSteps: ['8 ÷ 10 × 100', '= 80%'],
        explanation: 'Percentage yield compares actual and theoretical products: 8 ÷ 10 × 100 = 80%.',
        successMessage: 'An 80% yield keeps the sky rail moving!'
      },
      {
        id: 'l5-q24-stoichiometry-order', level: 5, type: 'ordering', title: 'Stoichiometry Process Puzzle',
        instruction: 'Arrange the complete stoichiometry process in the correct order.',
        draggableItems: [
          { id: 'balance', text: 'Balance equation' }, { id: 'mass-to-mole', text: 'Convert mass to mole' }, { id: 'ratio', text: 'Use mole ratio' },
          { id: 'mole-to-mass', text: 'Convert mole to mass' }, { id: 'answer', text: 'Write answer' }
        ],
        targets: [{ id: 'step-1', label: '1' }, { id: 'step-2', label: '2' }, { id: 'step-3', label: '3' }, { id: 'step-4', label: '4' }, { id: 'step-5', label: '5' }],
        correctAnswer: { balance: 'step-1', 'mass-to-mole': 'step-2', ratio: 'step-3', 'mole-to-mass': 'step-4', answer: 'step-5' },
        hint: 'A balanced equation supplies the mole ratio, so it must come first.',
        explanation: 'Every stoichiometry calculation follows this route: balance, convert mass to mole, use the mole ratio, convert mole to mass, then write the final answer.',
        successMessage: 'The final rail route is planned!'
      },
      {
        id: 'l5-q25-final-crystal-challenge', level: 5, type: 'mixed', title: 'Final Crystal Challenge',
        instruction: 'Complete all four mini challenges without leaving this screen to restore the Golden Matter Crystal.',
        draggableItems: [{ id: 'proton', text: 'Proton' }, { id: 'carbon-12', text: 'Carbon-12' }],
        targets: [{ id: 'positive-charge', label: 'Atom task: +1 charge' }, { id: 'carbon-14', label: 'Isotope task: Carbon-14' }],
        content: { unit: 'molecules', coefficients: [{ id: 'h2', label: 'H₂' }, { id: 'o2', label: 'O₂' }, { id: 'h2o', label: 'H₂O' }] },
        correctAnswer: { proton: 'positive-charge', 'carbon-12': 'carbon-14', h2: 2, o2: 1, h2o: 2, molecules: 3.01e23 },
        acceptedAnswers: { molecules: ['3.01e23', '3.01 × 10²³'] },
        hint: 'A proton has +1 charge. Carbon-12 pairs with carbon-14. Balance water as 2:1:2, then use N = nNₐ for 0.5 mol.',
        workingSteps: ['N = 0.5 × 6.02 × 10²³', '= 3.01 × 10²³ molecules'],
        explanation: 'Protons are +1, carbon-12 and carbon-14 are isotopes, water balances as 2H₂ + O₂ → 2H₂O, and 0.5 mol contains 3.01 × 10²³ molecules.',
        successMessage: 'Excellent, Rail Guardian! The Golden Matter Crystal is restored!'
      }
    ]
  };

  const TOPICS = { 1: 'Classification of Matter', 2: 'Atomic Structure', 3: 'Isotopes', 4: 'Mole Concept', 5: 'Stoichiometry' };
  const SUPPLIED_OFFICIAL_QUESTIONS = [...OFFICIAL_QUESTION_SETS[1], ...OFFICIAL_QUESTION_SETS[2], ...OFFICIAL_QUESTION_SETS[3]];

  function getQuestionsForLevel(level) {
    const routeQuestions = OFFICIAL_QUESTION_SETS[level] || [];
    const source = routeQuestions.length ? routeQuestions : SUPPLIED_OFFICIAL_QUESTIONS;
    return routeQuestions.length >= 5 ? routeQuestions.slice(0, 5) : Array.from({ length: 5 }, (_, index) => source[index % source.length]);
  }
  function getStationChallengesForLevel(level) { return level === 5 ? OFFICIAL_QUESTION_SETS[5].slice(5) : []; }

  window.CHEMRAIL_QUESTIONS = { OFFICIAL_QUESTION_SETS, TOPICS, getQuestionsForLevel, getStationChallengesForLevel };
}());
