export interface NavItem { title: string; path: string; href: string; }
export interface NavSection { title: string; items: NavItem[]; }
export const navSections: NavSection[] = [
  {
    "title": "Home",
    "items": [
      {
        "title": "Home",
        "path": "index.md",
        "href": "/"
      }
    ]
  },
  {
    "title": "Start here",
    "items": [
      {
        "title": "Create a repository",
        "path": "engineering/make-this-your-repo-template.md",
        "href": "/engineering/make-this-your-repo-template/"
      },
      {
        "title": "Adopt the template",
        "path": "engineering/using-the-template.md",
        "href": "/engineering/using-the-template/"
      },
      {
        "title": "Template guide",
        "path": "engineering/template-guide.md",
        "href": "/engineering/template-guide/"
      },
      {
        "title": "Project context",
        "path": "project/context.md",
        "href": "/project/context/"
      },
      {
        "title": "Project capabilities",
        "path": "project/capabilities.md",
        "href": "/project/capabilities/"
      }
    ]
  },
  {
    "title": "Agentic SDLC",
    "items": [
      {
        "title": "Practices and governance",
        "path": "agentic/agentic-engineering-practices.md",
        "href": "/agentic/agentic-engineering-practices/"
      },
      {
        "title": "Context7 documentation",
        "path": "agentic/context7.md",
        "href": "/agentic/context7/"
      },
      {
        "title": "Ways of working",
        "path": "agentic/ways-of-working.md",
        "href": "/agentic/ways-of-working/"
      },
      {
        "title": "Agentic SDLC",
        "path": "agentic/sdlc.md",
        "href": "/agentic/sdlc/"
      },
      {
        "title": "End-to-end delivery",
        "path": "agentic/e2e-sdlc.md",
        "href": "/agentic/e2e-sdlc/"
      },
      {
        "title": "Spec-driven development",
        "path": "agentic/spec-driven-development.md",
        "href": "/agentic/spec-driven-development/"
      },
      {
        "title": "Diagramming standard",
        "path": "agentic/diagramming-standard.md",
        "href": "/agentic/diagramming-standard/"
      },
      {
        "title": "Skills catalogue",
        "path": "agentic/skills-catalogue.md",
        "href": "/agentic/skills-catalogue/"
      },
      {
        "title": "Agent tooling",
        "path": "agentic/agent-tooling.md",
        "href": "/agentic/agent-tooling/"
      },
      {
        "title": "Development environments",
        "path": "agentic/environments.md",
        "href": "/agentic/environments/"
      },
      {
        "title": "AI routing",
        "path": "agentic/9router.md",
        "href": "/agentic/9router/"
      },
      {
        "title": "Dynamic harness roadmap",
        "path": "agentic/ultimate-agentic-harness-roadmap.md",
        "href": "/agentic/ultimate-agentic-harness-roadmap/"
      }
    ]
  },
  {
    "title": "Cloud and data",
    "items": [
      {
        "title": "Azure engineering",
        "path": "cloud/azure-engineering-standard.md",
        "href": "/cloud/azure-engineering-standard/"
      },
      {
        "title": "Microsoft Foundry",
        "path": "cloud/microsoft-foundry.md",
        "href": "/cloud/microsoft-foundry/"
      },
      {
        "title": "Azure SQL",
        "path": "data/azure-sql-engineering-standard.md",
        "href": "/data/azure-sql-engineering-standard/"
      },
      {
        "title": "Supabase",
        "path": "data/supabase-engineering-standard.md",
        "href": "/data/supabase-engineering-standard/"
      },
      {
        "title": "Local LLM platforms",
        "path": "cloud/local-llm-platforms.md",
        "href": "/cloud/local-llm-platforms/"
      },
      {
        "title": "Enterprise AI platforms",
        "path": "cloud/enterprise-ai-platforms.md",
        "href": "/cloud/enterprise-ai-platforms/"
      },
      {
        "title": "Vercel, Node.js and AI Gateway",
        "path": "cloud/vercel-nodejs-ai-gateway.md",
        "href": "/cloud/vercel-nodejs-ai-gateway/"
      }
    ]
  },
  {
    "title": "GitHub and engineering",
    "items": [
      {
        "title": "GitHub Personal and Enterprise",
        "path": "engineering/github-personal-and-enterprise.md",
        "href": "/engineering/github-personal-and-enterprise/"
      },
      {
        "title": "GitHub CLI and secret management",
        "path": "engineering/github-cli-and-secret-management.md",
        "href": "/engineering/github-cli-and-secret-management/"
      },
      {
        "title": "GitHub settings and features",
        "path": "engineering/github-settings-and-features.md",
        "href": "/engineering/github-settings-and-features/"
      },
      {
        "title": "GitHub Actions best practices",
        "path": "engineering/github-actions-best-practices.md",
        "href": "/engineering/github-actions-best-practices/"
      },
      {
        "title": "GitHub standards",
        "path": "engineering/github-standards.md",
        "href": "/engineering/github-standards/"
      },
      {
        "title": "GitHub recommendations",
        "path": "engineering/github-recommendations-2026.md",
        "href": "/engineering/github-recommendations-2026/"
      },
      {
        "title": "Git workflow",
        "path": "engineering/git-workflow.md",
        "href": "/engineering/git-workflow/"
      },
      {
        "title": "Agent-framework-agnostic development",
        "path": "engineering/agent-framework-agnostic.md",
        "href": "/engineering/agent-framework-agnostic/"
      },
      {
        "title": "MCP and agent skills",
        "path": "engineering/mcp-and-agent-skills.md",
        "href": "/engineering/mcp-and-agent-skills/"
      },
      {
        "title": "Architecture",
        "path": "engineering/architecture.md",
        "href": "/engineering/architecture/"
      },
      {
        "title": "Repository architecture overview",
        "path": "architecture.md",
        "href": "/architecture/"
      },
      {
        "title": "CI/CD",
        "path": "engineering/ci-cd.md",
        "href": "/engineering/ci-cd/"
      },
      {
        "title": "Component structure",
        "path": "engineering/component-structure.md",
        "href": "/engineering/component-structure/"
      },
      {
        "title": "Implementation checklist",
        "path": "engineering/implementation-checklist.md",
        "href": "/engineering/implementation-checklist/"
      },
      {
        "title": "Versioning",
        "path": "engineering/versioning.md",
        "href": "/engineering/versioning/"
      },
      {
        "title": "Productised agile delivery",
        "path": "engineering/productised-agile-delivery.md",
        "href": "/engineering/productised-agile-delivery/"
      }
    ]
  },
  {
    "title": "Security, quality and UX",
    "items": [
      {
        "title": "Security guide",
        "path": "security/guide.md",
        "href": "/security/guide/"
      },
      {
        "title": "Privacy, governance and security",
        "path": "security/privacy-governance-and-security.md",
        "href": "/security/privacy-governance-and-security/"
      },
      {
        "title": "AI agent security testing",
        "path": "security/ai-agent-security-testing.md",
        "href": "/security/ai-agent-security-testing/"
      },
      {
        "title": "Compliance",
        "path": "security/compliance.md",
        "href": "/security/compliance/"
      },
      {
        "title": "Incident response",
        "path": "security/incident-response.md",
        "href": "/security/incident-response/"
      },
      {
        "title": "Supply chain",
        "path": "security/supply-chain.md",
        "href": "/security/supply-chain/"
      },
      {
        "title": "Vercel OIDC",
        "path": "security/vercel-oidc.md",
        "href": "/security/vercel-oidc/"
      },
      {
        "title": "Accessibility",
        "path": "quality/accessibility.md",
        "href": "/quality/accessibility/"
      },
      {
        "title": "SEO",
        "path": "quality/seo.md",
        "href": "/quality/seo/"
      },
      {
        "title": "Documentation website standard",
        "path": "quality/documentation-site-standard.md",
        "href": "/quality/documentation-site-standard/"
      },
      {
        "title": "WCAG AA standards",
        "path": "wcag-aa-standards.md",
        "href": "/wcag-aa-standards/"
      },
      {
        "title": "Web standards",
        "path": "web-standards.md",
        "href": "/web-standards/"
      },
      {
        "title": "Brand guidelines",
        "path": "marketing/brand-guidelines.md",
        "href": "/marketing/brand-guidelines/"
      },
      {
        "title": "Website standards",
        "path": "marketing/standards.md",
        "href": "/marketing/standards/"
      },
      {
        "title": "Marketing website template",
        "path": "marketing/template.md",
        "href": "/marketing/template/"
      },
      {
        "title": "Website polishing checklist",
        "path": "website-polishing-standards.md",
        "href": "/website-polishing-standards/"
      }
    ]
  },
  {
    "title": "Architecture and decisions",
    "items": [
      {
        "title": "Overview",
        "path": "decisions/README.md",
        "href": "/decisions/"
      },
      {
        "title": "ADR-000 Agentic SDLC",
        "path": "decisions/ADR-000-agentic-sdlc-standard.md",
        "href": "/decisions/adr-000-agentic-sdlc-standard/"
      },
      {
        "title": "ADR-001",
        "path": "decisions/ADR-001-record-architecture-decisions.md",
        "href": "/decisions/adr-001-record-architecture-decisions/"
      }
    ]
  },
  {
    "title": "Operations",
    "items": [
      {
        "title": "Workflows",
        "path": "workflows.md",
        "href": "/workflows/"
      },
      {
        "title": "Release notes",
        "path": "release-notes.md",
        "href": "/release-notes/"
      },
      {
        "title": "Status",
        "path": "status/progress.md",
        "href": "/status/progress/"
      }
    ]
  }
];
