
const scenarios = [
  {
    id: 1, category: "Digital Life", difficulty: "Medium",
    title: "The suspicious message",
    description: "You receive an urgent message that appears to come from a friend. It says they need help immediately and asks you to open a link. The message feels unusual.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    short: "A familiar contact sends you an unexpected urgent link.",
    choices: [
      { text: "Open the link immediately to help your friend.", score: 0, title: "Acting without checking", explanation: "Urgency can pressure people into acting before thinking. An unexpected link may be unsafe, even when it appears to come from someone familiar." },
      { text: "Contact your friend through another trusted method.", score: 3, title: "A careful decision", explanation: "Verifying through a separate communication channel helps establish whether the message is genuine before you act." },
      { text: "Forward the message to other friends and ask them.", score: 1, title: "More opinions, but more risk", explanation: "Other people may not know whether the message is genuine. Forwarding suspicious links can spread the same risk." }
    ],
    takeaway: "Verify unexpected requests independently. Never let urgency replace careful judgement."
  },
  {
    id: 2, category: "Real Life", difficulty: "Easy",
    title: "The missed deadline",
    description: "You are working on an important assignment. You realise you may not finish it by the deadline. What is your next move?",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=80",
    short: "An important deadline is approaching and you are behind.",
    choices: [
      { text: "Stay silent and hope nobody notices.", score: 0, title: "Avoiding the situation", explanation: "Silence removes the opportunity to discuss solutions. It may also damage trust if the deadline is missed." },
      { text: "Explain the situation early and share a realistic completion plan.", score: 3, title: "Responsible communication", explanation: "Early communication gives everyone time to adjust expectations and consider reasonable solutions." },
      { text: "Submit incomplete work without explaining anything.", score: 1, title: "A partial response", explanation: "Submitting something may help, but explaining what is complete and what remains gives useful context." }
    ],
    takeaway: "Communicate early, take responsibility and make realistic commitments."
  },
  {
    id: 3, category: "Critical Thinking", difficulty: "Medium",
    title: "The viral claim",
    description: "A dramatic post is spreading rapidly online. Thousands of people have shared it, but the post does not mention where its information came from.",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80",
    short: "A popular online claim has no clear source.",
    choices: [
      { text: "Believe it because so many people shared it.", score: 0, title: "Popularity is not proof", explanation: "A large number of shares does not establish whether information is accurate. False claims can spread widely." },
      { text: "Check the original source and compare reliable reporting.", score: 3, title: "Evidence before belief", explanation: "Finding the original source and comparing independent reporting helps reveal missing context and unsupported claims." },
      { text: "Reject it immediately because it looks dramatic.", score: 1, title: "A cautious but incomplete response", explanation: "Dramatic presentation is a reason to investigate, not enough by itself to prove a claim false." }
    ],
    takeaway: "Popularity, confidence and presentation are not substitutes for evidence."
  },
  {
    id: 4, category: "Ethical Dilemmas", difficulty: "Hard",
    title: "Credit where it belongs",
    description: "Your group completes a project. During the presentation, another member takes credit for an idea that you originally contributed.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=80",
    short: "Someone else receives recognition for your contribution.",
    choices: [
      { text: "Interrupt angrily in front of everyone.", score: 0, title: "Emotion takes control", explanation: "Public confrontation can shift attention away from the actual issue and make a productive conversation harder." },
      { text: "Calmly clarify your contribution and discuss it privately afterward.", score: 3, title: "Assertive and constructive", explanation: "You protect your contribution while keeping the conversation focused on facts and a fair resolution." },
      { text: "Say nothing, even if the pattern continues.", score: 1, title: "Avoiding conflict", explanation: "Silence may avoid immediate discomfort, but it does not address repeated unfairness." }
    ],
    takeaway: "Stand up for fair recognition while communicating clearly and respectfully."
  },
  {
    id: 5, category: "Digital Life", difficulty: "Medium",
    title: "The public Wi-Fi question",
    description: "You are using a public Wi-Fi network and need to access an important online account. You are unsure whether the network is trustworthy.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    short: "You need an account, but the public network is unfamiliar.",
    choices: [
      { text: "Use the network without checking anything.", score: 0, title: "Taking an unnecessary risk", explanation: "An unfamiliar network may not be trustworthy. Sensitive account activity deserves extra care." },
      { text: "Wait until you can use a trusted connection and check the account's security.", score: 3, title: "Security-first thinking", explanation: "Using a trusted connection and checking the website or app carefully reduces avoidable exposure." },
      { text: "Ask nearby strangers whether the network is safe.", score: 1, title: "Not reliable verification", explanation: "Other users may not know who operates the network or whether it is genuine." }
    ],
    takeaway: "Treat unfamiliar networks cautiously and protect sensitive account activity."
  },
  {
    id: 6, category: "Real Life", difficulty: "Easy",
    title: "The unclear instruction",
    description: "A teacher or team leader gives you an instruction, but you are not sure what the expected result should look like.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80",
    short: "You have a task but the instructions are unclear.",
    choices: [
      { text: "Guess what they mean and start immediately.", score: 1, title: "A risky assumption", explanation: "Starting quickly may feel productive, but an incorrect assumption can create unnecessary rework." },
      { text: "Ask a focused question and confirm the expected outcome.", score: 3, title: "Clarity before action", explanation: "A short clarification can prevent misunderstandings and make the work more efficient." },
      { text: "Ignore the task until someone explains it again.", score: 0, title: "Waiting without communicating", explanation: "If you need clarification, asking directly is more constructive than silently delaying." }
    ],
    takeaway: "Asking a clear question is a practical skill, not a weakness."
  },
  {
    id: 7, category: "Critical Thinking", difficulty: "Hard",
    title: "Two conflicting reports",
    description: "Two websites publish different explanations of the same event. Both sound confident, but their conclusions do not match.",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=80",
    short: "Two sources disagree about the same event.",
    choices: [
      { text: "Choose whichever report agrees with your existing opinion.", score: 0, title: "Confirmation bias", explanation: "Selecting information because it supports an existing belief can hide important contradictory evidence." },
      { text: "Compare original evidence, dates, sources and what each report leaves out.", score: 3, title: "Evidence-led comparison", explanation: "Checking source quality, original documents, publication dates and missing context helps evaluate competing accounts." },
      { text: "Assume both reports are equally correct.", score: 1, title: "False balance", explanation: "Two conflicting claims do not automatically have equal evidence behind them." }
    ],
    takeaway: "Compare the evidence behind a claim, not just the confidence of its presentation."
  },
  {
    id: 8, category: "Ethical Dilemmas", difficulty: "Medium",
    title: "The private screenshot",
    description: "A friend sends you a private conversation screenshot involving another person. They suggest sharing it in a group chat because it is interesting.",
    image: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1000&q=80",
    short: "A private conversation could become public gossip.",
    choices: [
      { text: "Share it because everyone will probably find it interesting.", score: 0, title: "Privacy ignored", explanation: "Private messages can contain sensitive information. Sharing them without permission can damage trust." },
      { text: "Avoid forwarding it and encourage your friend to respect privacy.", score: 3, title: "Respecting boundaries", explanation: "Choosing not to spread private material protects the people involved and avoids unnecessary harm." },
      { text: "Share it but remove the person's name.", score: 1, title: "An incomplete safeguard", explanation: "Removing a name may not prevent people from identifying someone through the conversation or surrounding details." }
    ],
    takeaway: "Pause before sharing private material. Permission and context matter."
  },
  {
    id: 9, category: "Digital Life", difficulty: "Hard",
    title: "The unbelievable giveaway",
    description: "An online account claims you have won an expensive prize. It asks for personal details and says you must respond quickly to claim it.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    short: "A prize offer demands personal information urgently.",
    choices: [
      { text: "Provide the details before the offer expires.", score: 0, title: "Pressure wins", explanation: "Urgent prize claims can be used to collect personal information. A countdown is not proof of legitimacy." },
      { text: "Verify the offer through the organisation's official website or verified channel.", score: 3, title: "Independent verification", explanation: "Checking an offer through an independently located official channel is safer than trusting a message's own links." },
      { text: "Ask the account to send more proof through direct messages.", score: 1, title: "The source is still unverified", explanation: "An unverified account can provide convincing-looking material. Independent confirmation is more useful." }
    ],
    takeaway: "Unexpected prizes and urgent requests deserve independent verification."
  },
  {
    id: 10, category: "Real Life", difficulty: "Medium",
    title: "The last-minute change",
    description: "Your team has nearly finished a presentation when someone suggests a major change. The deadline is close and the team is divided.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80",
    short: "A major change is suggested just before the deadline.",
    choices: [
      { text: "Accept every change to avoid disagreement.", score: 0, title: "Agreement without evaluation", explanation: "Not every suggestion improves the final result, especially when time is limited." },
      { text: "Evaluate the change against the goal, time and likely benefit.", score: 3, title: "Practical decision-making", explanation: "A quick assessment of impact, effort and available time helps the team choose responsibly." },
      { text: "Reject the idea without hearing the explanation.", score: 1, title: "Too quick to dismiss", explanation: "A useful idea may be missed if it is rejected before its value is understood." }
    ],
    takeaway: "Good decisions balance potential benefit against time, effort and risk."
  },
  {
    id: 11, category: "Critical Thinking", difficulty: "Medium",
    title: "The familiar expert",
    description: "A popular online personality makes a confident claim about a complicated subject. Their profile looks professional, but they provide no supporting evidence.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    short: "A popular personality makes an unsupported claim.",
    choices: [
      { text: "Accept it because the person has many followers.", score: 0, title: "Authority by popularity", explanation: "Followers and presentation do not establish expertise or prove that a specific claim is accurate." },
      { text: "Check their relevant expertise and the evidence behind the claim.", score: 3, title: "Checking credibility", explanation: "Relevant qualifications, transparent evidence and independent sources matter more than popularity alone." },
      { text: "Dismiss everything they say because they are online.", score: 1, title: "Judging the platform, not the evidence", explanation: "Online sources can be useful or unreliable. Evaluate the specific claim and its supporting evidence." }
    ],
    takeaway: "Evaluate expertise in context and inspect the evidence supporting each claim."
  },
  {
    id: 12, category: "Ethical Dilemmas", difficulty: "Hard",
    title: "Difficult feedback",
    description: "A teammate tells you that your recent work needs improvement. You disagree with some points, but they may have noticed something you missed.",
    image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
    short: "Feedback feels unfair, but may contain useful information.",
    choices: [
      { text: "Reject the feedback immediately and defend everything.", score: 0, title: "Defensiveness blocks learning", explanation: "Rejecting feedback before understanding it can prevent you from noticing genuine areas for improvement." },
      { text: "Listen, ask for specific examples and consider what is useful.", score: 3, title: "Open-minded evaluation", explanation: "Specific examples make feedback easier to assess. You can accept useful points without agreeing with everything." },
      { text: "Agree with every point, even if you do not understand it.", score: 1, title: "Agreement without understanding", explanation: "Listening is valuable, but meaningful improvement requires understanding which points are accurate and actionable." }
    ],
    takeaway: "Listen carefully, ask for examples and evaluate feedback rather than reacting automatically."
  }
];

const grid = document.getElementById("scenarioGrid");
const modal = document.getElementById("scenarioModal");
const choicesBox = document.getElementById("choices");
const feedback = document.getElementById("feedback");

let activeScenario = null;
let activeFilter = "all";
let answered = false;

const STORAGE_KEY = "vyro_decision_arena_v1";

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && Array.isArray(saved.completed)
      ? saved
      : { completed: [], points: 0, best: 0 };
  } catch {
    return { completed: [], points: 0, best: 0 };
  }
}

let progress = loadProgress();

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  updateStats();
}

function updateStats() {
  const completed = progress.completed.length;
  const total = scenarios.length;
  const accuracy = completed
    ? Math.round((progress.points / (completed * 3)) * 100)
    : 0;

  document.getElementById("completedStat").textContent = completed;
  document.getElementById("pointsStat").textContent = progress.points;
  document.getElementById("bestStat").textContent = progress.best + "%";
  document.getElementById("progressText").textContent = `${completed} / ${total} completed`;
  document.getElementById("progressBar").style.width = `${(completed / total) * 100}%`;
  document.getElementById("scenarioCount").textContent = total;
}

function renderScenarios() {
  const filtered = scenarios.filter(s =>
    activeFilter === "all" || s.category === activeFilter
  );

  grid.innerHTML = filtered.map(s => {
    const done = progress.completed.some(item => item.id === s.id);
    return `
      <article class="scenario-card">
        <div class="card-image" style="background-image:url('${s.image}')">
          <span class="card-number">SCENARIO / ${String(s.id).padStart(3,"0")}</span>
        </div>
        <div class="card-content">
          <div class="card-tags"><span>${s.category}</span><span>${s.difficulty}</span></div>
          <h3>${s.title}</h3>
          <p>${s.short}</p>
          <div class="card-bottom">
            <span class="${done ? "completed-label" : ""}">${done ? "✓ COMPLETED" : "INTERACTIVE CHALLENGE"}</span>
            <button data-open="${s.id}">${done ? "Play again ↗" : "Enter challenge ↗"}</button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-open]").forEach(button => {
    button.addEventListener("click", () => openScenario(Number(button.dataset.open)));
  });
}

function openScenario(id) {
  activeScenario = scenarios.find(s => s.id === id);
  if (!activeScenario) return;

  answered = false;
  document.getElementById("modalCategory").textContent = activeScenario.category;
  document.getElementById("modalDifficulty").textContent = activeScenario.difficulty + " LEVEL";
  document.getElementById("modalNumber").textContent =
    `SCENARIO / ${String(activeScenario.id).padStart(3,"0")}`;
  document.getElementById("modalTitle").textContent = activeScenario.title;
  document.getElementById("modalDescription").textContent = activeScenario.description;
  document.getElementById("modalImage").style.backgroundImage =
    `url("${activeScenario.image}")`;

  choicesBox.innerHTML = "";
  activeScenario.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${choice.text}`;
    button.addEventListener("click", () => chooseAnswer(index));
    choicesBox.appendChild(button);
  });

  feedback.hidden = true;
  choicesBox.hidden = false;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  document.getElementById("modalClose").focus();
}

function chooseAnswer(index) {
  if (answered || !activeScenario) return;
  answered = true;

  const selected = activeScenario.choices[index];
  const buttons = choicesBox.querySelectorAll(".choice-btn");
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === index) button.classList.add("selected");
  });

  const previous = progress.completed.find(item => item.id === activeScenario.id);
  const previousScore = previous ? previous.score : 0;

  if (!previous) {
    progress.completed.push({ id: activeScenario.id, score: selected.score });
    progress.points += selected.score;
  } else {
    progress.points = Math.max(0, progress.points - previousScore + selected.score);
    previous.score = selected.score;
  }

  const accuracy = Math.round(
    (progress.points / (progress.completed.length * 3)) * 100
  );
  progress.best = Math.max(progress.best || 0, accuracy);
  saveProgress();
  renderScenarios();

  document.getElementById("feedbackLabel").textContent =
    `YOUR RESULT · ${selected.score} / 3 POINTS`;
  document.getElementById("feedbackTitle").textContent = selected.title;
  document.getElementById("feedbackText").textContent = selected.explanation;
  document.getElementById("takeaway").textContent =
    `KEY TAKEAWAY: ${activeScenario.takeaway}`;

  feedback.hidden = false;
  feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeScenario = null;
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter").forEach(item =>
    item.classList.toggle("active", item === button)
  );
  renderScenarios();
});

document.getElementById("featuredStart").addEventListener("click", () => {
  openScenario(1);
});

document.getElementById("modalClose").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target.dataset.close === "true") closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

document.getElementById("nextScenario").addEventListener("click", () => {
  if (!activeScenario) return;
  const next = scenarios.find(s =>
    !progress.completed.some(item => item.id === s.id)
  );
  if (next) openScenario(next.id);
  else closeModal();
});

document.getElementById("retryScenario").addEventListener("click", () => {
  if (activeScenario) openScenario(activeScenario.id);
});

document.getElementById("resetProgress").addEventListener("click", () => {
  const confirmed = confirm("Reset all Decision Arena progress on this browser?");
  if (!confirmed) return;

  progress = { completed: [], points: 0, best: 0 };
  saveProgress();
  renderScenarios();
});

renderScenarios();
updateStats();
