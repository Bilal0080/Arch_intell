
import { Pillar, JourneyStep, TechBlueprint } from './types';

export const NINE_PILLARS: Pillar[] = [
  {
    id: 1,
    title: "Spec-Driven Deployment",
    description: "Utilizing Cloud-Native Blueprints to deploy complex systems from high-level specifications.",
    icon: "📝",
    details: ["Architecture-as-Code", "Validation against spec", "Automated Blueprinting"]
  },
  {
    id: 2,
    title: "Full-Stack Fusion",
    description: "Modern stack mastery with Next.js frontend and FastAPI/SQLModel backends.",
    icon: "⚡",
    details: ["Next.js App Router (v16+)", "FastAPI + SQLModel", "Better Auth JWT Integration"]
  },
  {
    id: 3,
    title: "Reusable Intelligence",
    description: "Developing agent skills and modular subagents that persist across the ecosystem.",
    icon: "🧠",
    details: ["Agent Skills Dev", "Subagent Orchestration", "Prompt Libraries"]
  },
  {
    id: 4,
    title: "Agentic Interoperability",
    description: "Leveraging the Model Context Protocol (MCP) and OpenAI Agents SDK for deep tool integration.",
    icon: "🔌",
    details: ["MCP SDK Integration", "OpenAI Agents SDK", "Tool-Calling Patterns"]
  },
  {
    id: 5,
    title: "Event-Driven Mastery",
    description: "Building resilient, decoupled systems using Kafka and the Dapr runtime.",
    icon: "📡",
    details: ["Kafka Pub/Sub", "Dapr Sidecars", "State Management"]
  },
  {
    id: 6,
    title: "Cloud-Native Power",
    description: "Enterprise-grade container orchestration from development to production.",
    icon: "☁️",
    details: ["Kubernetes (K8s)", "Helm Charts", "Minikube Local Dev"]
  },
  {
    id: 7,
    title: "Agentic AIOps",
    description: "Operating infrastructure using AI tools like kubectl-ai, kagent, and Claude Code.",
    icon: "🤖",
    details: ["kubectl-ai", "Agentic Troubleshooting", "Claude Code Workflows"]
  },
  {
    id: 8,
    title: "Automated Blueprints",
    description: "Standardized templates for rapid, repeatable AI-native application deployment.",
    icon: "🏛️",
    details: ["Helm-based Blueprints", "Docker Compose Sync", "Env-Driven Config"]
  },
  {
    id: 9,
    title: "Human-Centric Conductor",
    description: "The engineer shifts from coder to conductor, managing the symphony of agents.",
    icon: "🎼",
    details: ["System Orchestration", "Agent Supervision", "Architectural Authority"]
  }
];

export const HACKATHON_JOURNEY: JourneyStep[] = [
  {
    stage: "Phase I",
    title: "In-Memory Python Console App",
    description: "Establish CRUD foundation using pure Python CLI. Focus on Spec-Kit Plus, Claude Code, and UV project management with a /src folder and specs history.",
    tech: ["Python 3.13+", "UV", "Claude Code", "Spec-Kit Plus"],
    status: 'completed'
  },
  {
    stage: "Phase II",
    title: "Full-Stack Web Application",
    description: "Evolution to Next.js 16+ and FastAPI. Includes Better Auth (JWT) and persistent storage on Neon DB.",
    tech: ["Next.js 16+", "FastAPI", "SQLModel", "Neon DB", "Better Auth (JWT)"],
    status: 'completed'
  },
  {
    stage: "Phase III",
    title: "AI-Powered Todo Chatbot",
    description: "Integrate OpenAI Agents and MCP SDK to provide a natural language interface for task management.",
    tech: ["OpenAI ChatKit", "Agents SDK", "Official MCP SDK"],
    status: 'current'
  },
  {
    stage: "Phase IV",
    title: "Local Kubernetes Deployment",
    description: "Containerize the application and orchestrate locally using Minikube, Helm, and kubectl-ai.",
    tech: ["Docker", "Minikube", "Helm", "kubectl-ai", "kagent"],
    status: 'upcoming'
  },
  {
    stage: "Phase V",
    title: "Advanced Cloud Deployment",
    description: "Full event-driven scaling on DigitalOcean (DOKS) with Kafka and Dapr sidecars.",
    tech: ["Kafka", "Dapr", "DigitalOcean DOKS", "Helm"],
    status: 'upcoming'
  }
];

export const TECH_BLUEPRINTS: TechBlueprint[] = [
  {
    id: "phase-1-uv-console",
    name: "Phase I: UV + Python Console",
    description: "Clean Python structure with UV for dependency management. Includes /src for app logic and /specs for versioning requirements.",
    stack: ["Python 3.13+", "UV", "Spec-Kit Plus", "Claude Code"],
    manifestExample: `[project]
name = "hackathon-todo-cli"
version = "0.1.0"
description = "Spec-driven CLI Todo"
dependencies = [
    "rich>=13.0.0",
    "pydantic>=2.0.0"
]

[tool.uv]
managed = true

# Folder Structure:
# /src - Python source
# /specs - Spec history
# CONSTITUTION.md - Ethics
# CLAUDE.md - Instructions`
  },
  {
    id: "phase-2-auth-sync",
    name: "Phase II: Better Auth + FastAPI Auth",
    description: "Pattern for secure user isolation. Better Auth (JS) issues JWTs, FastAPI (Python) verifies via shared secret.",
    stack: ["Better Auth", "JWT", "FastAPI", "Next.js 16"],
    manifestExample: `## FastAPI JWT Middleware
@app.middleware("http")
async def verify_better_auth(request: Request, call_next):
    token = request.headers.get("Authorization")
    if not token:
        return JSONResponse(status_code=401, content={"msg": "Unauthorized"})
    # Verify JWT using BETTER_AUTH_SECRET
    user = verify_jwt(token, os.getenv("BETTER_AUTH_SECRET"))
    request.state.user = user
    return await call_next(request)`
  },
  {
    id: "spec-kit-monorepo",
    name: "Spec-Kit Monorepo Structure",
    description: "Standardized folder organization for full-stack projects to optimize Claude Code and Spec-Kit Plus context.",
    stack: ["Spec-Kit Plus", "Claude Code", "Next.js", "FastAPI"],
    manifestExample: `hackathon-todo/
├── .spec-kit/
│   └── config.yaml
├── specs/
│   ├── overview.md
│   ├── architecture.md
│   ├── api/
│   │   └── rest-endpoints.md
│   ├── database/
│   └── ui/
├── frontend/
├── backend/
└── docker-compose.yml`
  }
];
