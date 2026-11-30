const TOPIC_META = {
  All: {
    label: "All Specializations",
    description: "Cross-domain assessment covering web engineering, AI/ML systems, and data structures."
  },
  "Web & Cloud Engineering": {
    label: "Web & Cloud Engineering",
    description: "Modern browser APIs, HTTP/caching semantics, async JS, and deployment fundamentals."
  },
  "Generative AI & LLMs": {
    label: "Generative AI & LLMs",
    description: "Attention mechanisms, retrieval-augmented generation, embeddings, and evaluation trade-offs."
  },
  "Algorithms & Data Structures": {
    label: "Algorithms & Data Structures",
    description: "Complexity analysis, balanced trees, graph/search patterns, and memory trade-offs."
  }
};

const QUESTIONS = [
  {
    id: "web-1",
    topic: "Web & Cloud Engineering",
    difficulty: "Easy",
    question: "Which HTTP status code indicates that a requested resource has been permanently moved to a new URI?",
    options: ["301 Moved Permanently", "403 Forbidden", "409 Conflict", "502 Bad Gateway"],
    answerIndex: 0,
    explanation: "301 signals a permanent redirect so clients and search engines update bookmarks and indexes to the new location."
  },
  {
    id: "web-2",
    topic: "Web & Cloud Engineering",
    difficulty: "Medium",
    question: "In browser rendering, which CSS change avoids triggering layout recalculation and repainting the full page?",
    options: ["Modifying width and margin", "Animating transform and opacity", "Toggling display: none repeatedly", "Changing font-size on body"],
    answerIndex: 1,
    explanation: "transform and opacity can be composited directly on the GPU layer without forcing layout reflow."
  },
  {
    id: "web-3",
    topic: "Web & Cloud Engineering",
    difficulty: "Hard",
    question: "What does the Cache-Control: stale-while-revalidate=60 directive allow a client or CDN to do?",
    options: [
      "Bypass cache headers completely for 60 seconds",
      "Serve a slightly expired cached response while refreshing it asynchronously in the background",
      "Lock the resource in memory for 60 minutes without revalidation",
      "Force a 304 Not Modified response on every request"
    ],
    answerIndex: 1,
    explanation: "stale-while-revalidate lets caches return stale content immediately for low latency while revalidating asynchronously."
  },
  {
    id: "web-4",
    topic: "Web & Cloud Engineering",
    difficulty: "Medium",
    question: "Why does Promise.allSettled() differ from Promise.all() when handling multiple API calls?",
    options: [
      "It runs promises sequentially rather than concurrently",
      "It resolves after all promises settle, reporting individual fulfilled or rejected outcomes",
      "It automatically retries failed network requests three times",
      "It converts non-Promise values into errors"
    ],
    answerIndex: 1,
    explanation: "Promise.all() rejects immediately on the first failure, whereas Promise.allSettled() waits for every promise to finish."
  },
  {
    id: "ai-1",
    topic: "Generative AI & LLMs",
    difficulty: "Easy",
    question: "What is the primary role of a vector embedding in a Retrieval-Augmented Generation (RAG) pipeline?",
    options: [
      "Encrypting prompts before sending them to an API",
      "Representing text semantics in a dense numerical space for similarity search",
      "Compressing JSON payloads into binary files",
      "Replacing the LLM's tokenizer with regex rules"
    ],
    answerIndex: 1,
    explanation: "Embeddings map text chunks into numerical vectors so semantically similar passages can be retrieved via cosine or dot-product similarity."
  },
  {
    id: "ai-2",
    topic: "Generative AI & LLMs",
    difficulty: "Medium",
    question: "Lowering a language model's sampling temperature toward 0 generally causes outputs to become:",
    options: [
      "More deterministic and focused on high-probability tokens",
      "Longer and more creative with rare vocabulary",
      "Completely immune to prompt instructions",
      "Faster to tokenize without affecting probabilities"
    ],
    answerIndex: 0,
    explanation: "Lower temperature sharpens the probability distribution toward top-ranked tokens, increasing consistency."
  },
  {
    id: "ai-3",
    topic: "Generative AI & LLMs",
    difficulty: "Hard",
    question: "Why do long-context LLM systems still benefit from chunking and retrieval rather than dumping entire repositories into every prompt?",
    options: [
      "Context windows cannot process plain text files",
      "Large irrelevant context increases latency, cost, and 'lost-in-the-middle' attention degradation",
      "Vector databases eliminate the need for any model inference",
      "Prompts above 1,000 tokens disable system instructions"
    ],
    answerIndex: 1,
    explanation: "Stuffing massive irrelevant context raises token cost and latency and can dilute retrieval precision across long sequences."
  },
  {
    id: "ai-4",
    topic: "Generative AI & LLMs",
    difficulty: "Medium",
    question: "Which evaluation practice best reduces grading bias when using an LLM-as-a-Judge?",
    options: [
      "Using a clear rubric, reference answers, and position-swap checks",
      "Asking the judge model to score without criteria",
      "Testing on a single prompt example",
      "Ignoring edge-case outputs"
    ],
    answerIndex: 0,
    explanation: "Structured rubrics, ground-truth reference answers, and order-swap checks make automated evaluations much more reliable."
  },
  {
    id: "ds-1",
    topic: "Algorithms & Data Structures",
    difficulty: "Easy",
    question: "Which data structure is best suited for Breadth-First Search (BFS) traversal level by level?",
    options: ["FIFO Queue", "LIFO Stack", "Min-Heap", "Trie"],
    answerIndex: 0,
    explanation: "A FIFO queue explores nodes in the order they are discovered, naturally visiting levels in breadth-first order."
  },
  {
    id: "ds-2",
    topic: "Algorithms & Data Structures",
    difficulty: "Medium",
    question: "Why does a self-balancing Binary Search Tree (such as an AVL tree) rotate nodes after insertions or deletions?",
    options: [
      "To convert the tree into a hash table",
      "To keep tree height O(log n) and prevent skewed O(n) worst-case search times",
      "To store duplicate keys in a single root node",
      "To eliminate recursion from tree traversal"
    ],
    answerIndex: 1,
    explanation: "Rotations restore height balance so search, insert, and delete operations stay logarithmic."
  },
  {
    id: "ds-3",
    topic: "Algorithms & Data Structures",
    difficulty: "Hard",
    question: "In an LRU (Least Recently Used) cache requiring O(1) get and put operations, which combination of structures is standard?",
    options: [
      "Hash map + doubly linked list",
      "Array + binary search only",
      "Stack + singly linked queue",
      "Set + priority queue with O(n) lookup"
    ],
    answerIndex: 0,
    explanation: "A hash map gives O(1) key lookup to nodes while a doubly linked list gives O(1) splicing and eviction of the oldest item."
  },
  {
    id: "ds-4",
    topic: "Algorithms & Data Structures",
    difficulty: "Medium",
    question: "What is the time complexity of binary search on a sorted array of n elements?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"],
    answerIndex: 1,
    explanation: "Binary search halves the remaining search interval at each step, taking O(log n) comparisons."
  }
];

const state = {
  selectedTopic: "All",
  questions: [],
  currentIndex: 0,
  userAnswers: [],
  instantFeedback: true,
  shuffleEnabled: true,
  timePerQuestion: 30,
  secondsLeft: 30,
  elapsedSeconds: 0,
  timerId: null,
  elapsedId: null,
  lastReport: null
};

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

function showScreen(screen) {
  [startScreen, quizScreen, resultsScreen].forEach((s) => s.classList.add("hidden"));
  screen.classList.remove("hidden");
}

function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getFilteredPreview() {
  const difficulty = document.getElementById("difficulty-select").value;
  return QUESTIONS.filter((q) => {
    const topicOk = state.selectedTopic === "All" || q.topic === state.selectedTopic;
    const diffOk = difficulty === "All" || q.difficulty === difficulty;
    return topicOk && diffOk;
  });
}

function updateTopicSummary() {
  const matches = getFilteredPreview();
  const count = matches.length || QUESTIONS.length;
  const label = TOPIC_META[state.selectedTopic]?.label || state.selectedTopic;
  document.getElementById("selected-topic-summary").textContent =
    `${label} • ${count} ${count === 1 ? "Question" : "Questions"}`;
}

function renderTopicCards() {
  const grid = document.getElementById("topic-cards-grid");
  grid.innerHTML = "";

  Object.entries(TOPIC_META).forEach(([key, meta]) => {
    const count =
      key === "All" ? QUESTIONS.length : QUESTIONS.filter((q) => q.topic === key).length;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `topic-card${state.selectedTopic === key ? " active" : ""}`;
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(state.selectedTopic === key));
    btn.innerHTML = `
      <div class="topic-card-top">
        <span class="topic-title">${meta.label}</span>
        <span class="topic-count mono">${count} Qs</span>
      </div>
      <p class="topic-desc">${meta.description}</p>
    `;

    btn.addEventListener("click", () => {
      state.selectedTopic = key;
      renderTopicCards();
      updateTopicSummary();
    });

    grid.appendChild(btn);
  });

  updateTopicSummary();
}

function startQuiz(reuseQuestions = false) {
  if (!reuseQuestions) {
    state.timePerQuestion = Number(document.getElementById("timer-select").value);
    state.instantFeedback = document.getElementById("instant-feedback-toggle").checked;
    state.shuffleEnabled = document.getElementById("shuffle-toggle").checked;

    const filtered = getFilteredPreview();
    const pool = filtered.length ? filtered : [...QUESTIONS];
    state.questions = state.shuffleEnabled ? shuffleArray(pool) : pool;
  }

  state.currentIndex = 0;
  state.userAnswers = Array(state.questions.length).fill(null);
  state.elapsedSeconds = 0;

  clearInterval(state.elapsedId);
  state.elapsedId = setInterval(() => {
    state.elapsedSeconds += 1;
  }, 1000);

  showScreen(quizScreen);
  renderQuestion();
  resetQuestionTimer();
}

function resetQuestionTimer() {
  clearInterval(state.timerId);
  const timerEl = document.getElementById("timer-text");

  if (state.timePerQuestion === 0) {
    timerEl.textContent = "Untimed";
    timerEl.classList.remove("danger");
    return;
  }

  state.secondsLeft = state.timePerQuestion;
  timerEl.textContent = `${state.secondsLeft}s`;
  timerEl.classList.remove("danger");

  state.timerId = setInterval(() => {
    state.secondsLeft -= 1;
    timerEl.textContent = `${state.secondsLeft}s`;
    if (state.secondsLeft <= 5) {
      timerEl.classList.add("danger");
    }

    if (state.secondsLeft <= 0) {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
        resetQuestionTimer();
      } else {
        finishQuiz();
      }
    }
  }, 1000);
}

function getCurrentStreak() {
  let streak = 0;
  for (let i = 0; i <= state.currentIndex; i++) {
    const picked = state.userAnswers[i];
    if (picked !== null && picked === state.questions[i].answerIndex) {
      streak += 1;
    } else if (picked !== null) {
      streak = 0;
    }
  }
  return streak;
}

function renderDots() {
  const dotsRow = document.getElementById("question-dots");
  dotsRow.innerHTML = "";

  state.questions.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot-btn mono";
    if (idx === state.currentIndex) dot.classList.add("active");
    if (state.userAnswers[idx] !== null) dot.classList.add("answered");
    dot.textContent = idx + 1;
    dot.addEventListener("click", () => {
      state.currentIndex = idx;
      renderQuestion();
      resetQuestionTimer();
    });
    dotsRow.appendChild(dot);
  });
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const selected = state.userAnswers[state.currentIndex];
  const total = state.questions.length;

  document.getElementById("progress-text").textContent = `Q ${state.currentIndex + 1} / ${total}`;
  document.getElementById("topic-badge").textContent = q.topic;
  document.getElementById("difficulty-badge").textContent = q.difficulty;
  document.getElementById("streak-badge").textContent = `🔥 Streak: ${getCurrentStreak()}`;
  document.getElementById("progress-fill").style.width = `${((state.currentIndex + 1) / total) * 100}%`;
  document.getElementById("question-text").textContent = q.question;

  renderDots();

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";
  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    if (selected === idx) {
      btn.classList.add("selected");
      if (state.instantFeedback) {
        btn.classList.add(idx === q.answerIndex ? "correct-choice" : "wrong-choice");
      }
    } else if (state.instantFeedback && selected !== null && idx === q.answerIndex) {
      btn.classList.add("correct-choice");
    }

    const keyEl = document.createElement("span");
    keyEl.className = "option-key mono";
    keyEl.textContent = letters[idx];

    const textEl = document.createElement("span");
    textEl.textContent = optText;

    btn.append(keyEl, textEl);
    btn.addEventListener("click", () => {
      state.userAnswers[state.currentIndex] = idx;
      renderQuestion();
    });
    optionsContainer.appendChild(btn);
  });

  const feedbackBox = document.getElementById("feedback-box");
  if (!state.instantFeedback || selected === null) {
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";
  } else {
    const isRight = selected === q.answerIndex;
    feedbackBox.className = `feedback-box ${isRight ? "ok" : "bad"}`;
    feedbackBox.textContent = `${isRight ? "✓ Correct!" : "✕ Not quite."} ${q.explanation}`;
  }

  document.getElementById("prev-btn").disabled = state.currentIndex === 0;
  document.getElementById("next-btn").disabled = state.currentIndex === total - 1;
}

function calculateScores() {
  let correct = 0;
  let incorrect = 0;
  let unanswered = 0;
  let points = 0;
  let runningStreak = 0;
  let bestStreak = 0;
  const topicStats = {};

  const details = state.questions.map((q, idx) => {
    if (!topicStats[q.topic]) {
      topicStats[q.topic] = { correct: 0, total: 0 };
    }
    topicStats[q.topic].total += 1;

    const picked = state.userAnswers[idx];
    let status = "unanswered";

    if (picked === null) {
      unanswered += 1;
      runningStreak = 0;
    } else if (picked === q.answerIndex) {
      correct += 1;
      runningStreak += 1;
      bestStreak = Math.max(bestStreak, runningStreak);
      points += 100 + Math.max(0, runningStreak - 1) * 25;
      topicStats[q.topic].correct += 1;
      status = "correct";
    } else {
      incorrect += 1;
      runningStreak = 0;
      status = "incorrect";
    }

    return {
      index: idx + 1,
      topic: q.topic,
      difficulty: q.difficulty,
      question: q.question,
      pickedText: picked === null ? "No answer selected" : q.options[picked],
      correctText: q.options[q.answerIndex],
      explanation: q.explanation,
      status
    };
  });

  const total = state.questions.length;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;

  let rank = "Foundational Warmup";
  let rankDesc = "Good starting baseline—review the explanations below and retry to build consistency.";
  if (accuracy >= 90) {
    rank = "Principal Calibration";
    rankDesc = "High precision and strong conceptual command across the selected items.";
  } else if (accuracy >= 70) {
    rank = "Production Ready";
    rankDesc = "Solid practical understanding with only a few edge cases left to sharpen.";
  } else if (accuracy >= 50) {
    rank = "Developing Engineer";
    rankDesc = "Core concepts are taking shape—focus on the missed items in the review list.";
  }

  return {
    correct,
    incorrect,
    unanswered,
    total,
    accuracy,
    points,
    bestStreak,
    rank,
    rankDesc,
    topicStats,
    details
  };
}

function finishQuiz() {
  clearInterval(state.timerId);
  clearInterval(state.elapsedId);

  const summary = calculateScores();
  state.lastReport = summary;

  document.getElementById("rank-badge").textContent = summary.rank;
  document.getElementById("score-headline").textContent =
    `${summary.correct} / ${summary.total} Correct (${summary.accuracy}%)`;
  document.getElementById("rank-description").textContent = summary.rankDesc;

  document.getElementById("stat-points").textContent = `${summary.points} pts`;
  document.getElementById("stat-accuracy").textContent = `${summary.accuracy}%`;
  document.getElementById("stat-correct").textContent = summary.correct;
  document.getElementById("stat-missed").textContent = `${summary.incorrect} / ${summary.unanswered}`;
  document.getElementById("stat-streak").textContent = summary.bestStreak;
  document.getElementById("stat-time").textContent = `${state.elapsedSeconds}s`;

  renderTopicBreakdown(summary.topicStats);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === "all");
  });
  document.getElementById("action-toast").classList.add("hidden");

  renderReviewList("all");
  showScreen(resultsScreen);
}

function renderTopicBreakdown(topicStats) {
  const listEl = document.getElementById("topic-breakdown-list");
  listEl.innerHTML = "";

  Object.entries(topicStats).forEach(([topic, stat]) => {
    const pct = stat.total ? Math.round((stat.correct / stat.total) * 100) : 0;
    const row = document.createElement("div");
    row.innerHTML = `
      <div class="breakdown-row-head">
        <span><strong>${topic}</strong></span>
        <span class="mono">${stat.correct}/${stat.total} (${pct}%)</span>
      </div>
      <div class="mini-bar-track">
        <div class="mini-bar-fill" style="width: ${pct}%"></div>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function renderReviewList(filter) {
  const container = document.getElementById("review-container");
  container.innerHTML = "";

  const items = (state.lastReport?.details || []).filter((item) => {
    if (filter === "correct") return item.status === "correct";
    if (filter === "incorrect") return item.status !== "correct";
    return true;
  });

  if (!items.length) {
    container.innerHTML = "<p class='subtitle'>No questions in this filter category.</p>";
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = `review-item ${item.status === "correct" ? "is-correct" : "is-incorrect"}`;
    card.innerHTML = `
      <p class="review-meta mono">${item.topic} • ${item.difficulty}</p>
      <p><strong>${item.index}. ${item.question}</strong></p>
      <p><strong>Your Answer:</strong> ${item.pickedText}</p>
      <p><strong>Correct Answer:</strong> ${item.correctText}</p>
      <p class="subtitle compact">${item.explanation}</p>
    `;
    container.appendChild(card);
  });
}

function copySummaryToClipboard() {
  if (!state.lastReport) return;
  const r = state.lastReport;
  const text = [
    `QuizCraft Pro Report — ${r.rank}`,
    `Score: ${r.correct}/${r.total} (${r.accuracy}%) | Points: ${r.points} | Best Streak: ${r.bestStreak} | Time: ${state.elapsedSeconds}s`
  ].join("\n");

  const toast = document.getElementById("action-toast");
  navigator.clipboard?.writeText(text).then(() => {
    toast.textContent = "Score summary copied to clipboard.";
    toast.classList.remove("hidden");
  }).catch(() => {
    toast.textContent = text;
    toast.classList.remove("hidden");
  });
}

// Event Listeners
document.getElementById("difficulty-select").addEventListener("change", updateTopicSummary);
document.getElementById("start-btn").addEventListener("click", () => startQuiz(false));

document.getElementById("prev-btn").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
    resetQuestionTimer();
  }
});

document.getElementById("next-btn").addEventListener("click", () => {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    resetQuestionTimer();
  }
});

document.getElementById("submit-btn").addEventListener("click", finishQuiz);
document.getElementById("retry-btn").addEventListener("click", () => startQuiz(true));
document.getElementById("home-btn").addEventListener("click", () => {
  clearInterval(state.timerId);
  clearInterval(state.elapsedId);
  renderTopicCards();
  showScreen(startScreen);
});
document.getElementById("copy-report-btn").addEventListener("click", copySummaryToClipboard);

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderReviewList(btn.dataset.filter);
  });
});

document.addEventListener("keydown", (e) => {
  if (quizScreen.classList.contains("hidden")) return;
  if (["1", "2", "3", "4"].includes(e.key)) {
    const idx = Number(e.key) - 1;
    if (idx < state.questions[state.currentIndex].options.length) {
      state.userAnswers[state.currentIndex] = idx;
      renderQuestion();
    }
  } else if (e.key === "ArrowRight" && state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    resetQuestionTimer();
  } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
    resetQuestionTimer();
  } else if (e.key === "Enter" && state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    resetQuestionTimer();
  }
});

// Initialize Start View
renderTopicCards();