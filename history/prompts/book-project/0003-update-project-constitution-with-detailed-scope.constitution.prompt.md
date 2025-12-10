---
id: 0003
title: Update Project Constitution with Detailed Scope
stage: constitution
date: 2025-12-06
surface: agent
model: claude-sonnet-4-5-20251101
feature: book-project
branch: master
user: unknown
command: /sp.constitution
labels: ["constitution", "project-update"]
links:
  spec: specs/book-project/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
tests:
  - none
---

## Prompt

Project: AI/Spec-Driven Book on Physical AI & Humanoid Robotics

Target Audience:
Students, educators, and researchers with intermediate-to-advanced knowledge of AI and robotics.

Focus:
Bridging the digital brain and the physical body through Physical AI systems. Practical applications in humanoid robots, simulations, and real-world deployment.

Modules / Chapters:

Introduction to Physical AI & Humanoid Robotics

The Robotic Nervous System (ROS 2)

The Digital Twin (Gazebo & Unity)

The AI-Robot Brain (NVIDIA Isaac)

Vision-Language-Action (VLA)

Capstone: Autonomous Humanoid

Success Criteria:

Explains Physical AI principles and embodied intelligence.

Demonstrates ROS 2, Gazebo, Unity, NVIDIA Isaac usage.

Shows integration of LLMs for conversational robotics.

Includes visuals: diagrams, tables, code snippets, and simulated robot workflows.

Provides clear, traceable references (APA style, 40%+ peer-reviewed).

Chapters deployable to Docusaurus and GitHub Pages.

All content fact-checked, plagiarism-free, and suitable for target audience.

Constraints:

Word count: 15,000–20,000 words total, distributed across chapters.

Minimum 30 sources cited.

Deliverable format: Markdown for Docusaurus (ready for GitHub Pages), optional PDF.

Hardware/software setup references included (ROS 2, NVIDIA Isaac, Jetson Kits, Gazebo, Unity, LIDAR/IMU sensors).

Timeline: Capstone-ready content for simulated humanoid by end of book.

Not Covering:

Commercial vendor comparisons beyond recommended hardware.

Full ethical discussions (optional appendix).

Cloud setup cost calculations beyond general recommendations.

Chapter Template Example:

/sp.spec Chapter: [Chapter Title]

Purpose: [Why this chapter matters for Physical AI learning]

Scope: [Modules covered, skills taught, hardware/software requirements]

Content Requirements:
- Number of words: [X–Y]
- Visuals: diagrams, tables, simulation screenshots
- References: APA, traceable
- Step-by-step guidance for simulations, where applicable
- Hands-on examples using ROS 2, NVIDIA Isaac, or Unity

Subsections:
1. [Topic 1]
2. [Topic 2]
...
N. Summary & Key Takeaways

Success Criteria:
- Learning outcomes achieved
- Visuals included and properly referenced
- Chapter ready for Docusaurus + GitHub Pages
- Fact-checking and plagiarism compliance

## Response snapshot

The project constitution has been updated to version 1.1.0, incorporating the detailed project overview, modules, chapter guidelines, and exclusions. This constitutes a minor version bump due to the significant redefinition of the project's content and structure.

The following files are flagged for manual follow-up to ensure consistency with the updated constitution:
- `.specify/templates/plan-template.md`
- `.specify/templates/spec-template.md`
- `.specify/templates/tasks-template.md`
- `.specify/templates/commands/sp.constitution.md`

Suggested commit message:
`docs: amend constitution to v1.1.0 (redefined project scope, modules, and guidelines)`

## Outcome

- ✅ Impact: Project constitution updated with comprehensive details from user input.
- 🧪 Tests: none
- 📁 Files: .specify/memory/constitution.md updated
- 🔁 Next prompts: Continue with spec clarification or planning based on updated constitution.
- 🧠 Reflection: Successfully integrated detailed user input into the constitution, correctly handled versioning, and identified downstream impacts on templates.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
