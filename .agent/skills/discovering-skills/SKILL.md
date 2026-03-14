---
name: discovering-skills
description: Finds and recommends relevant skills from the SkillsMP database to enhance task execution. Use when the user asks for new capabilities or when a task seems complex and might benefit from an existing skill.
---

# Discovering Skills

This skill enables the discovery of specialized agent skills from the SkillsMP marketplace. It allows you to find ready-to-use workflows, instructions, and tools for specific tasks.

## When to use this skill

- When the user asks to "find a skill" for a specific topic.
- When starting a complex task (e.g., "Set up a Next.js project", "Configure AWS") where a specialized skill might exist.
- When you want to check if there are better ways/tools to accomplish a goal.
- When the user specifically mentions "skillmp" or "skillsmp".

## Workflow

1.  **Identify the Need**: Determine the keywords for the task (e.g., "react testing", "SEO optimization").
2.  **Search Skills**: Run the search script to query the SkillsMP database.
    ```bash
    python .agent/skills/discovering-skills/scripts/search_skills.py "<keywords>"
    ```
3.  **Analyze Results**: Review the descriptions and stars of the returned skills.
4.  **Recommend/Act**:
    - Present the top relevant skills to the user.
    - If the user wants to use a skill, you may need to follow the installation instructions provided in the search result (usually `git clone` or a specific install command).

## Instructions

### Searching for Skills

Run the python script with your search terms. Ensure you are in the project root:

```bash
python .agent/skills/discovering-skills/scripts/search_skills.py "your search query"
```

The script automatically loads the API key from `skillmp-apikey.json` in the project root.

### Interpreting Results

The output will be in Markdown. Look for:

- **High Star Count**: Indicates community trust.
- **Relevant Descriptions**: Ensure it matches the user's intent.
- **Install Command**: Command to install the skill (if available).

## Troubleshooting

- **API Key Error**: Ensure `skillmp-apikey.json` exists in the project root with the correct JSON structure (`{"APIKEY": "..."}`).
- **Network Error**: Check your internet connection.
