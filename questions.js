// KMC Race questions: Session 1 (exponents) + Session 2 part 1 (radicals). First option is correct; options are shuffled in the game.
const QUESTIONS = [
  { topic: 'Exponents', q: 'What is \\(2^5 \\times 2^3\\)?', o: ['\\(256\\)', '\\(64\\)', '\\(128\\)', '\\(16\\)', '\\(4^{8}\\)'], why: '\\(2^{5+3} = 2^8 = 256\\)' },
  { topic: 'Exponents', q: 'What is \\(\\dfrac{5^7}{5^5}\\)?', o: ['\\(25\\)', '\\(5\\)', '\\(125\\)', '\\(10\\)', '\\(1\\)'], why: '\\(5^{7-5} = 5^2 = 25\\)' },
  { topic: 'Exponents', q: 'What is \\((3^2)^3\\)?', o: ['\\(729\\)', '\\(243\\)', '\\(81\\)', '\\(18\\)', '\\(6561\\)'], why: '\\(3^{2\\times3} = 3^6 = 729\\)' },
  { topic: 'Exponents', q: 'What is \\(2^{-3}\\)?', o: ['\\(\\dfrac{1}{8}\\)', '\\(-8\\)', '\\(-6\\)', '\\(\\dfrac{1}{6}\\)', '\\(8\\)'], why: '\\(2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}\\)' },
  { topic: 'Exponents', q: 'What is \\(7^0 + 3^{-1}\\)?', o: ['\\(\\dfrac{4}{3}\\)', '\\(\\dfrac{1}{3}\\)', '\\(7\\tfrac{1}{3}\\)', '\\(-3\\)', '\\(4\\)'], why: '\\(1 + \\dfrac{1}{3} = \\dfrac{4}{3}\\)' },
  { topic: 'Radicals', q: 'Simplify \\(\\sqrt{50}\\).', o: ['\\(5\\sqrt{2}\\)', '\\(2\\sqrt{5}\\)', '\\(25\\sqrt{2}\\)', '\\(10\\sqrt{5}\\)', '\\(5\\sqrt{10}\\)'], why: '\\(\\sqrt{25\\times2} = 5\\sqrt{2}\\)' },
  { topic: 'Radicals', q: 'What is \\(\\sqrt{27} + \\sqrt{12}\\)?', o: ['\\(5\\sqrt{3}\\)', '\\(\\sqrt{39}\\)', '\\(6\\sqrt{3}\\)', '\\(5\\sqrt{6}\\)', '\\(13\\sqrt{3}\\)'], why: '\\(3\\sqrt{3} + 2\\sqrt{3} = 5\\sqrt{3}\\)' },
  { topic: 'Radicals', q: 'What is \\(\\sqrt{75} - \\sqrt{3}\\)?', o: ['\\(4\\sqrt{3}\\)', '\\(\\sqrt{72}\\)', '\\(5\\sqrt{3}\\)', '\\(5\\)', '\\(6\\sqrt{2}\\)'], why: '\\(5\\sqrt{3} - \\sqrt{3} = 4\\sqrt{3}\\)' },
  { topic: 'Radicals', q: 'What is \\(3\\sqrt{2} \\times 4\\sqrt{2}\\)?', o: ['\\(24\\)', '\\(12\\sqrt{2}\\)', '\\(7\\sqrt{2}\\)', '\\(12\\)', '\\(24\\sqrt{2}\\)'], why: '\\(3\\times4\\times\\sqrt{2}\\times\\sqrt{2} = 12\\times2 = 24\\)' },
  { topic: 'Radicals', q: 'Write \\(\\dfrac{10}{\\sqrt{5}}\\) without a root in the denominator.', o: ['\\(2\\sqrt{5}\\)', '\\(5\\sqrt{2}\\)', '\\(2\\)', '\\(10\\sqrt{5}\\)', '\\(\\sqrt{2}\\)'], why: '\\(\\dfrac{10}{\\sqrt{5}}\\times\\dfrac{\\sqrt{5}}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}\\)' },
];
const RACE_MINUTES = 10;
