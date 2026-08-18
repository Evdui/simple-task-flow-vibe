# Vibe vs. Pair Challenge

This challenge involves building the same Task Manager application twice to compare two distinct AI-assisted development workflows: **Vibe Coding** (using generative UI/app tools) and **AI Pair Programming** (using editor-integrated assistants). By the end, you'll have a clear understanding of the strengths and weaknesses of each approach.

## The App You Are Building

You will be building a standalone Task Manager. You must strictly follow the requirements outlined in the [app-spec.md](./app-spec.md) file for both versions.

## Your Folders

- `/vibe-version`: Use this folder for the version built using a "vibe" tool (e.g., Lovable, v0, Google AI Studio Build).
- `/pair-version`: Use this folder for the version built using an AI pair programming assistant (e.g., GitHub Copilot, Cursor).

## Live Deployments

- Vibe version: https://happy-task-maker-84.lovable.app/
- Pair version: https://spiffy-cuchufli-fab92c.netlify.app/

## Comparison Table

| **Dimension** | **Vibe Version** | **Pair Version** |
| ------------------------------------- | - | - |
| **Speed** | 1:10.3 to generate the app | 2:10.2 to generate the app |
| **Control** | Fast generation through natural-language instructions | More direct control over individual files and implementation |
| **Code Quality** | Functional and polished, but generated a relatively large React/TanStack project for this simple app | Simple and focused HTML, CSS, and JavaScript implementation |
| **Explainability** | Requires understanding the generated React/TanStack project structure | Easier to follow because the implementation uses straightforward HTML, CSS, and JavaScript |
| **Editability** | Changes can be requested through the vibe tool | Individual HTML, CSS, and JS files can be edited directly |

## When I Would Use Each Tool

- I would use Vibe Coding when I want to quickly create a working prototype from a clear description with minimal manual coding.
- I would use AI Pair Programming when I want more direct control over the code and want to make targeted changes while understanding the implementation.

## Tools Used

- **Vibe tool used:** Lovable
- **Pair tool used:** VS Code AI pair-programming assistant

## How to Submit

1. **PR Link:** https://github.com/kalviumcommunity/Project-Engineering/pull/100
2. **Video Link:** https://drive.google.com/file/d/1mg62d7-96qrhVNynkz126YShWJqPvJlA/view?usp=sharing