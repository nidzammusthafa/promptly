---
name: extended-thinking
description: Claude Opus 4.5/3.7 and DeepSeek-R1 extended thinking capabilities for deep reasoning, complex analysis, and multi-step synthesis. Enforce reasoning before responding.
---

# Extended Thinking

Levaerage the "Reasoning" or "Thinking" mode of modern LLMs (Claude 3.7 Sonnet, DeepSeek-R1, OpenAI o1/o3) for complex tasks.

## When to use

- When a problem requires thorough deliberation before a response.
- For deep analysis, multi-step synthesis, and complex architectural decisions.
- When accuracy is more important than speed.

## Instructions

1. **Activate Thinking**: For models that support it, explicitly set the `thinking` parameter or use a system prompt that encourages internal reasoning.
2. **Set Budget**: Configure a "thinking budget" (max tokens for reasoning) appropriate for the task complexity.
3. **Structured Reasoning**: Plan the response in steps:
   - Problem Analysis
   - Hypothesis Generation
   - Critical Evaluation
   - Final Synthesis
4. **Validation**: Use the extended reasoning to double-check edge cases and potential side effects.

## Parameters (Example for Claude)

- `thinking`: { "type": "enabled", "budget_tokens": 4000 }
