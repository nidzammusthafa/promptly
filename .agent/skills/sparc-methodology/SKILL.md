---
name: sparc-methodology
description: "Implementation of the Specification, Pseudocode, Architecture, Refinement, and Completion framework for robust AI-assisted development. Use for complex features, system design, or anytime high-quality, maintainable code is required."
---

# SPARC Methodology

A structured approach to software development designed for AI agents and human collaborators.

## The Five Phases of SPARC

### 1. Specification (S)

**Goal**: Define "What" we are building.

- Define functional and non-functional requirements.
- Establish acceptance criteria.
- Identify constraints and technical limitations.
- **Output**: `SPARC_SPEC.md` or updated documentation.

### 2. Pseudocode (P)

**Goal**: Plan the "How" without coding details.

- Outline the logic flow at a high level.
- Define key data structures and algorithms.
- Map out edge cases and how to handle them.
- **Output**: Draft logic in comments or a plan document.

### 3. Architecture (A)

**Goal**: Design the system structure.

- Define components, interfaces, and data flows.
- Map out file changes and new file locations.
- Ensure consistency with existing codebase patterns.
- **Output**: Detailed `implementation_plan.md`.

### 4. Refinement (R)

**Goal**: Iterative implementation and testing.

- Implement features in small, testable chunks.
- Perform Test-Driven Development (TDD) where possible.
- Update plans based on discoveries during coding.
- **Output**: Working code with tests.

### 5. Completion (C)

**Goal**: Delivery and validation.

- Final verification against acceptance criteria.
- Documentation updates (README, API docs).
- Final cleanup and codebase optimization.
- **Output**: Fully functional feature and walkthrough.

---

## When to Use This Skill

- Building a new feature from scratch.
- Refactoring a complex module.
- Scaling existing architecture.
- Troubleshooting deep architectural flaws.

## Operating Instructions

1.  **Phase Transition**: Always state which phase of SPARC you are in.
2.  **Artifact focus**: Ensure artifacts are updated at each phase boundary.
3.  **Iterative mindset**: Do not skip to coding (R) without clear specs (S) and architecture (A).
