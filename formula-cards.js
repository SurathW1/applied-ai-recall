const formulaCards = [
  [
    2,
    "A* route score",
    "Start → Mill: 3 · Mill → Bridge: 5 · estimate left: 2",
    "What is the cost to Bridge, and what is its A* score?",
    "g = 3 + 5 = 8. f = g + h = 8 + 2 = 10. Count from Start even when the question says “through Mill”."
  ],
  [
    2,
    "Search priorities",
    "Park (g=2,h=8) · Mill (7,1) · Lake (3,4)",
    "Which node does each search expand next?",
    "UCS minimises g: Park. Greedy minimises h: Mill. A* minimises g+h: Lake (7). BFS takes the first queued node and finds a fewest-edge route."
  ],
  [
    4,
    "State space",
    "3 rooms · 2 independent lights · 3 battery states",
    "How many complete states are possible?",
    "States = product of independent choices. R × 2ⁿ × B = 3 × 4 × 3 = 36. Here n counts lights."
  ],
  [
    2,
    "Last row",
    "Full tree · b = 3 · root at depth 0",
    "How many nodes are AT depth 3?",
    "Nodes at depth d = bᵈ. Here 3³ = 27. The row sizes are 1 → 3 → 9 → 27."
  ],
  [
    2,
    "Whole tree",
    "Full tree · b = 3 · deepest level d = 3",
    "How many nodes are there THROUGH depth 3?",
    "Total = 1 + b + … + bᵈ = 1 + 3 + 9 + 27 = 40. Shortcut for b > 1: (b^(d+1) − 1)/(b − 1). For b = 1, total = d + 1."
  ],
  [
    2,
    "Waiting siblings",
    "4 children per fork · first descent to depth 3",
    "How many siblings are waiting at the first leaf?",
    "Waiting siblings = (b − 1) × d = 3 × 3 = 9. At each of three forks, one child was followed and three were left waiting."
  ],
  [
    2,
    "DFS complexity",
    "Tree search · current path and waiting siblings · maximum depth m",
    "Which expression is time, and which is space?",
    "Worst-case time O(bᵐ), space O(bm) for branching factor b > 1. Time counts the whole search; space counts the path and waiting siblings."
  ],
  [
    3,
    "Minimax",
    "MAX root → two MIN children → leaves (9,2) and (5,8)",
    "What score reaches the root?",
    "MIN = smallest child; MAX = largest child. Work upwards: max(min(9,2), min(5,8)) = max(2,5) = 5."
  ],
  [
    3,
    "Alpha–beta",
    "MAX has 7 · new MIN branch shows 9, 8, 5, ?",
    "When can the rest be skipped?",
    "Start α = −∞, β = +∞. MAX updates α = max(α,value); MIN updates β = min(β,value). Cut when β ≤ α. Here seeing 5 is enough: 5 ≤ 7. A tie also suffices for the root value."
  ],
  [
    8,
    "Neuron score",
    "z = 3x − 2y + 1 · x = 2 · y = 4",
    "What is the score BEFORE activation?",
    "z = Σ(input × weight) + bias. Here 6 − 8 + 1 = −1. Count the minus sign once; add the printed bias once."
  ],
  [
    8,
    "ReLU",
    "Scores before activation: −4, 0, 3",
    "What are the outputs and why use this activation?",
    "ReLU(z) = max(0,z). Outputs: 0, 0, 3. The bend at zero introduces nonlinearity."
  ],
  [
    8,
    "Gradient descent",
    "w = 2 · learning rate = 0.1 · gradient = −3",
    "What is the new weight?",
    "New weight = w − learning rate × gradient = 2 − (0.1 × −3) = 2.3. Backpropagation calculates the gradient."
  ],
  [
    9,
    "Weighted filter",
    "Pixels: 2 → 5 → 4 · weights: [+2, −1]",
    "What scores come from the two windows?",
    "Score = Σ(pixel × matching weight). First: 2×2 − 5 = −1. Second: 2×5 − 4 = 6. Feature map: [−1, 6]."
  ],
  [
    9,
    "Signed edges",
    "Pixels: 9 → 4 → 4 → 7 · weights: [−1,+1]",
    "What does each step contribute?",
    "For this filter, score = right − left. Map = [−5, 0, 3]. Magnitude gives strength; the sign gives direction."
  ],
  [
    9,
    "Max pooling",
    "Block: −8, −3, −6, −5 · no activation first",
    "What value survives?",
    "Max pooling = largest entry in the block. Here it is −3."
  ],
  [
    9,
    "Average pooling",
    "Block: −4, 8, 2, −6 · apply ReLU first",
    "What is the final pooled score?",
    "Average = sum / number of entries. After ReLU: 0,8,2,0. Average = 10/4 = 2.5. Include the zeros in the count."
  ],
  [
    7,
    "Accuracy and gap",
    "36 of 40 test answers correct · training accuracy 95%",
    "What are test accuracy and the generalisation gap?",
    "Accuracy = correct / total × 100% = 90%. Gap = training accuracy − test accuracy = 5 percentage points."
  ],
  [
    5,
    "Implication and CNF",
    "P → Q",
    "How do you remove the implication arrow?",
    "P → Q ≡ ¬P ∨ Q. Only P true and Q false breaks the rule."
  ],
  [
    5,
    "Distribution",
    "P → (Q ∧ R)",
    "How do you express both requirements in CNF?",
    "¬P ∨ (Q ∧ R) ≡ (¬P ∨ Q) ∧ (¬P ∨ R). For “at least one” instead: P → (Q ∨ R) ≡ ¬P ∨ Q ∨ R."
  ],
  [
    5,
    "De Morgan’s laws",
    "¬(A ∧ B) · ¬(A ∨ B)",
    "What happens to each operator and each letter?",
    "¬(A ∧ B) ≡ ¬A ∨ ¬B. ¬(A ∨ B) ≡ ¬A ∧ ¬B. Swap AND and OR; negate each part."
  ],
  [
    5,
    "Resolution",
    "P ∨ Q · ¬Q ∨ R · ¬R ∨ T",
    "Resolve on Q, then R. What survives?",
    "(P ∨ Q), (¬Q ∨ R) ⇒ P ∨ R. Then (P ∨ R), (¬R ∨ T) ⇒ P ∨ T. Join survivors with OR."
  ],
  [
    5,
    "Quantifiers",
    "Count tutors within ONE tutorial",
    "What counts satisfy at most, at least, and exactly one?",
    "At most one: count ≤ 1. At least one: count ≥ 1. Exactly one: count = 1. Zero breaks “at least one”."
  ],
  [
    5,
    "Prolog argument order",
    "parent(maya,leo).  teacher(leo,ava).",
    "Which additional fact completes the grandparent proof?",
    "parent(leo,ava). Read parent(first,second) as parent → child. The chain must be Maya → Leo → Ava with both links labelled parent."
  ],
  [
    10,
    "Token context",
    "Context: The train · next piece: arrived",
    "What context is used on the following prediction?",
    "Append the emitted piece to the previous context. The next prediction uses “The train arrived”."
  ],
  [
    7,
    "Generalisation",
    "Training/test: 97/60, 61/60, 96/95",
    "What does each pair suggest for this digit task?",
    "High training and low test suggests overfitting. Both low suggests underfitting. Both high and close suggests good generalisation on comparable test data."
  ]
].map(([w, topic, clue, q, a], index) => ({id: 'formula-' + index, w, topic, clue, q, a}));
