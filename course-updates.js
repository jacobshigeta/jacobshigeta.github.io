const bottleMessages = {
  601: {
    description: "Introduction to the importance of building and utilizing AI systems and an exploration of the current industry landscape.",
    takeaways: ["Coding with AI", "Lots of Career Paths", "Building a Chatbot", "Scribe Writing"]
  },
  603: {
    description: "Provides necessary programming skills in Python for data science and AI, and introduces language models as programming copilots. Students also learn AI-assisted programming through validation, testing, documentation, optimization, and software design.",
    takeaways: ["Coding with AI", "LLMs", "Semantic Searching", "SQL Databases", "Deploying Web Apps"]
  }
};

function workshopPhoto(file,alt){
  return `<button type="button" class="photo" aria-haspopup="dialog" aria-label="Enlarge screenshot. ${alt}">
    <img src="ICS603-Assignments-and-Workshops/Workshops/Workshop ${file}.png" alt="${alt}">
  </button>`;
}

const workshops603 = [
  {
    id:"workshop-2", date:"2026-10-22", title:"Workshop 2 — Start Your Project",
    body:"",
    content:workshopPhoto("2/Change","Merged pull request validating Pokémon names against a supplied catalog. All 12 tests passed.")
  },
  {
    id:"workshop-3", date:"2026-10-29", title:"Workshop 3 — Skills for Software Engineering",
    body:"",
    content:`
    <h2>Feature · Card image identification</h2>
    <h3>Summary</h3>
    <ul>
      <li>Connect the collector page to a Pydantic AI vision agent through the configured OpenAI-compatible gateway. Uploading a card image returns its main Pokemon character or a useful uncertainty/error response instead of a fake card.</li>
      <li>Implement the image-identification increment in <code>docs/proposal.md</code>, <strong>LLM role</strong>, and its approved design. Move the proposal to the documented path and correct its relative image links. Card retrieval, prices, text-search interpretation, and persistent Chase Cards remain future work.</li>
      <li>Separate schemas, image/name rules, model configuration, workflow coordination, and HTTP body limits; update AGENTS.md Layout. Accept JPEG/PNG/WebP up to 5 MiB, bound HTTP bodies before JSON parsing, and apply a 30-second model deadline. Read LLM_API_TOKEN, LLM_API_GATEWAY, and LLM_MODEL from the environment.</li>
      <li>Preserve user inputs and show progress/retryable errors. Accept image-only requests without a prompt. Document local setup and provider disclosure in README.md.</li>
    </ul>
    <h3>Test plan</h3>
    <h4>Completed</h4>
    <ul>
      <li><code>uv run ruff check</code> — All checks passed!</li>
      <li><code>uv run mypy</code> — Success: no issues found in 9 source files.</li>
      <li><code>uv run pytest</code> — 42 passed, real model calls blocked.</li>
      <li>Headless Chrome smoke test with TestModel: success, progress/button disabling, retained prompt/file, uncertainty, invalid image, network failure, and HTTP 413 recovery.</li>
      <li>Independent read-only review: no Critical or Important code defects.</li>
    </ul>
    <h4>Pending</h4>
    <ul>
      <li>Test recognition accuracy using the configured real gateway/model, including Japanese cards and ambiguous images; no live model request was made during this implementation.</li>
      <li>Additional no-network verification of actual model-factory configuration wiring (review minor).</li>
      <li>Direct multi-message ASGI body-limit coverage; current TestClient generator tests coalesce chunks (review minor).</li>
    </ul>
    <p>Local validation checks signatures, not complete image decoding; provider failures are handled without exposing provider details. The implementation uses the existing feature branch in the shared checkout; temporary browser/ledger artifacts under <code>.superpowers/</code> are excluded.</p>
    ${workshopPhoto("3/Feature Part 2","Five commits for card image identification and the merged pull request.")}
    <h2>Skill · Pull request diagrams</h2>
    <h3>Summary</h3>
    <ul>
      <li>Add <code>.agents/skills/pr-diagrams/SKILL.md</code> with automatic selection enabled and an AGENTS.md instruction to apply it before Codex creates a PR or updates its scope.</li>
      <li>Add a focused Mermaid diagram based on the actual PR diff: sequence, workflow, component, state, or data view as appropriate. Preserve existing prose, Summary, and Test plan when refreshing it.</li>
      <li>Document this convention in <code>docs/proposal.md</code>, <strong>Development review</strong>, with its approved design and implementation plan. This is a Codex skill, not GitHub event automation.</li>
    </ul>
    <p>This PR targets <code>feat/complete-card-type-identification</code> so its diff contains only the skill and associated documentation.</p>
    ${workshopPhoto("3/Skill Diagram","Workflow from loading the pr-diagrams skill and reading the diff to selecting a diagram and preparing the pull request for review.")}
    <h3>Test plan</h3>
    <h4>Completed</h4>
    <ul>
      <li>Skill-creator validator: <code>Skill is valid!</code></li>
      <li><code>uv run ruff check</code>: All checks passed!</li>
      <li><code>uv run mypy</code>: Success: no issues found in 9 source files</li>
      <li><code>uv run pytest</code>: 71 passed in 2.29s</li>
      <li>Baseline PR-description exercise omitted the diagram; skill-guided exercises supplied diagrams for runtime and documentation changes and preserved existing text during a structural update.</li>
      <li>Independent review: no Critical or Important issues.</li>
      <li><code>git diff --cached --check</code>: passed.</li>
    </ul>
    <h4>Pending</h4>
    <ul><li>Confirm Mermaid visual rendering in GitHub; no local renderer was available.</li></ul>
    ${workshopPhoto("3/Skill Part 3","The automatic PR diagram skill was merged and the branch was deleted.")}`
  }
];
