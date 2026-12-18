# OpenAPI Skills

## Not another AI wrapper around APIs.

OpenAPI Skills is a deterministic, schema-centered CLI that gives developers and AI agents a shared way to explore, understand, test, and use APIs.

**Work directly from OpenAPI and GraphQL schemas.** Discover operations, inspect endpoints, execute live requests, validate contracts, and generate reusable artifacts without manually rebuilding API collections or repeatedly feeding entire specifications to AI agents.

**One API contract. One CLI. For developers and AI agents.**

**Status:** Actively maintained · **License:** Apache-2.0 ([LICENSE](./LICENSE))

![Legacy downloads](https://img.shields.io/badge/Legacy%20downloads-5347-blue)

![Current npm downloads](https://img.shields.io/badge/dynamic/json?url=https://api.npmjs.org/downloads/point/2020-01-01:2030-01-01/@tzurp/openapi-skills&query=$.downloads&label=Current%20downloads&color=blue)

![OpenAPI Skills CLI](https://raw.githubusercontent.com/tzurp/images/refs/heads/main/openapi-skills.png)

---

## Why OpenAPI Skills?

OpenAPI and GraphQL schemas already contain everything needed to understand and work with an API.

The challenge is that developers often end up:

- Searching through large schema files
- Rebuilding requests manually
- Creating API collections before they can start testing
- Repeatedly supplying the same schema to AI tools
- Maintaining separate workflows for humans and automation

OpenAPI Skills creates a single schema-backed workflow that works for both developers and AI agents.

```text
          API Schema
               │
               ▼
        OpenAPI Skills
        ┌──────┴──────┐
        ▼             ▼
   Developer      AI Agent
```

The API contract becomes the source of truth for exploration, requests, validation, automation, and code generation.

---

## Get Started in Seconds

Install the Free CLI:

```bash
npm install -g @tzurp/openapi-skills
```

Enable AI-agent workflows by installing the Skill bundle:

```bash
openapi-skills install --skills
```

The installer lets you choose a supported agent environment or a custom location.

Generate API artifacts directly from an OpenAPI specification:

```bash
openapi-skills generate https://petstore.swagger.io/v2/swagger.json \
  --base-url=https://petstore.swagger.io/v2 \
  --rename petstore
```

Explore your API from the terminal:

```bash
openapi-skills list --api petstore --method GET
```

**Or let your AI agent do the work:**

```text
/openapi-skills explore the Petstore API using https://petstore.swagger.io/v2/swagger.json and list all available GET operations.
```

**One API contract. One CLI. Two ways to work.**

No API collections to build. No GUI required.

[Explore the full Quick Start](#quick-start)

---

## How Is OpenAPI Skills Different From Postman?

Postman is excellent for graphical API exploration, testing, and team collaboration.

OpenAPI Skills takes a different approach: **start with the API contract and work directly from your terminal or AI agent.**

Instead of building and maintaining API collections, use your OpenAPI specification to discover operations, inspect schemas, execute requests, and generate reusable artifacts.

### Where OpenAPI Skills Shines

- **Schema-first:** Work directly from OpenAPI contracts.
- **CLI-first:** Explore and execute requests without opening a GUI.
- **Agent-ready:** Give AI agents focused, schema-backed operation details.
- **Reusable:** Keep generated API artifacts in your development workspace.
- **Lightweight workflow:** Get started without manually building API collections.

Already using Postman? Keep using it.

Use OpenAPI Skills alongside your existing tools to explore, execute, and automate API workflows directly from the contract, through the same CLI developers and AI agents share.

---

## Features

- **Explore APIs:** Discover operations by method, path, tag, or keyword across OpenAPI 2.0/3.0.x and GraphQL schemas.
- **Inspect endpoints:** Understand parameters, request bodies, headers, and response schemas.
- **Execute live requests:** Generate, customize, and reuse schema-backed requests without maintaining API collections.
- **Validate contracts:** Identify issues in OpenAPI specifications.
- **Generate artifacts:** Create reusable operation metadata and schema files.
- **Manage cookies:** Store and retrieve cookies across API requests.
- **Work with multiple APIs:** Manage separate schema workspaces simultaneously.
- **Enable AI agents:** Provide operation-focused context for code generation, tests, documentation, and multi-step workflows.

---

## Choose the Right Version for You

**Start free. Explore, understand, test, and automate APIs without unnecessary setup.**

The Free CLI handles everyday API workflows, including live requests, schema exploration, validation, and AI-agent integration.

Need more advanced capabilities? [OpenAPI Skills Pro](https://github.com/tzurp/openapi-skills-pro) extends the same workflow with mock servers, response validation, schema diffing, interactive documentation, and code-first generation.

### Comparison Table

| **Scenario / Workflow** | **Free CLI** | **Pro CLI** |
| --- | --- | --- |
| **Explore OpenAPI & GraphQL schemas** | ✔ Explore OpenAPI 2.0 / 3.0.x & GraphQL schemas | ✔ Same, with OpenAPI 3.1 support |
| **Generate artifacts** | ✔ endpoints.json, schemas/ | ✔ Extended artifacts for docs, diffing & analysis |
| **Validate schemas** | ✔ Built‑in validation | ✔ Deep validation + version comparison |
| **Prepare & execute live API requests** | ✔ API request builder | ✔ Same, plus mock‑server integration |
| **AI agent workflows** | ✔ Skill bundle for compatible agents | ✔ Skill bundle plus OpenAPI annotation generation |
| **Cookie jar** | ✔ Cookie jar support | ✔ Automatically merge cookies into requests |
| **Mock server** | — | ✔ Local mock server from schema artifacts |
| **HTML API documentation** | — | ✔ Generate interactive HTML docs |
| **Compare API responses with response schemas** | — | ✔ Validate API responses against their OpenAPI response schemas |
| **Schema diffing / version comparison** | — | ✔ Operation‑level diffing & breaking‑change detection |
| **Code‑first OpenAPI generation** | — | ✔ Bootstrap OpenAPI from annotated source code |
| **Distribution** | `npm install -g` | Native installers (Windows/macOS/Linux) |

---

**Ready to get started?**

[Install the Free CLI](#quick-start) | [Explore OpenAPI Skills Pro](https://github.com/tzurp/openapi-skills-pro)

---

## Quick Start

Install the CLI:

```bash
npm install -g @tzurp/openapi-skills
```

Install the Skill bundle:

```bash
openapi-skills install --skills
```

Or install globally:

```bash
openapi-skills install --skills --global
```

Supported locations include:

- `.cursor/skills/`
- `.github/skills/`
- `.claude/skills/`
- `.agent/skills/`
- Custom locations

---

### Generate Artifacts From a Schema

```bash
openapi-skills generate https://petstore.swagger.io/v2/swagger.json \
  --base-url=https://petstore.swagger.io/v2 \
  --rename petstore
```

This creates:

```text
.openapi-skills/
  petstore/
    endpoints.json
    schemas/
```

Once generated, you can immediately:

- Discover operations
- Explore schemas
- Inspect endpoints
- Build requests
- Execute API calls
- Validate contracts

without manually searching through the specification.

---

### Explore an API

List operations:

```bash
openapi-skills list --api petstore --method POST --index 0:10
```

Filter operations:

```bash
openapi-skills list --api petstore --method GET --path /pet --tag pet
```

Describe an operation:

```bash
openapi-skills describe addPet --api petstore
```

---

### Execute Requests

Create and execute a request:

```bash
openapi-skills request addPet \
  --api petstore \
  --force \
  --update-request '{"body.id":1,"body.name":"Fluffy"}' \
  --omit-empty
```

Use `--force-request` to reset only the request artifact from the cached operation schema. `--force` refreshes both the operation schema and the request artifact.

Use `--omit-empty` to remove optional fields containing empty strings while preserving required fields.

OpenAPI Skills builds requests directly from the API schema, helping keep requests aligned with the contract.

Responses are stored alongside request artifacts:

```text
.openapi-skills/
└── petstore/
    └── schemas/
        └── addPet/
            ├── request.json  ⟵ 💡CLI-managed; human-editable
            └── response.json ⟵ Saved API response
```

Request artifacts can be edited directly by human users when needed. AI agents must manage requests exclusively through CLI commands.

---

### Cookie Handling

Cookies received from responses are stored per API. In the Free CLI, retrieve the appropriate Cookie header and attach it manually to subsequent requests. OpenAPI Skills Pro supports automatic cookie injection.

Retrieve a cookie header:

```bash
openapi-skills get-env --api petstore --cookie-for getPetById
```

Clear cookies:

```bash
openapi-skills set-env --api petstore --clear-cookies
```

---

### Validate Schemas

```bash
openapi-skills generate --validate https://petstore.swagger.io/v2/swagger.json
```

Validate API contracts before using them in development, CI pipelines, automation workflows, or AI Agent integrations.

---

## AI Agent Integration

OpenAPI Skills includes a Skill bundle that teaches compatible AI agents how to use the CLI through natural language.

Instead of reconstructing API behavior from prompts, agents work directly with schema-derived information.

Agents can:

- Explore APIs
- Discover operations
- Generate code
- Create tests
- Execute requests
- Validate contracts
- Build workflows
- Generate documentation

### Example Agent Request

```text
/openapi-skills make a live request to addPet with name "Fluffy"
using the schema https://petstore.swagger.io/v2/swagger.json
and base URL https://petstore.swagger.io/v2
```

The agent can:

1. Parse the schema
2. Generate artifacts
3. Locate the operation
4. Build a valid request
5. Execute the API call
6. Return the response

### Example Questions

```text
/openapi-skills what can you do?

/openapi-skills describe addPet

/openapi-skills show me the first POST operation

/openapi-skills how do I add an auth token to a request?
```

---

#### AI Agent Examples

| Natural Language Request | Result |
| --- | --- |
| Make a live request to addPet with name Fluffy | Executes request |
| Show me the first POST operation | Lists matching endpoints |
| Describe addPet | Displays operation details |
| Validate this API schema | Executes schema validation |
| Create a Playwright API test for addPet | Generates Playwright test |
| Build a TypeScript client | Generates typed client code |
| Create add, fetch, delete workflow | Builds multi-step scenario |

---

## Video Demo

Watch OpenAPI Skills in action:

https://github.com/tzurp/openapi-skills-cli/releases/tag/video

---

## Support

- GitHub Issues: https://github.com/tzurp/openapi-skills-cli/issues
- Email: support@bedekbyte.com

CLI help:

```bash
openapi-skills --help
openapi-skills <command> --help
```

---

## Links

- npm: https://www.npmjs.com/package/@tzurp/openapi-skills
- GitHub: https://github.com/tzurp/openapi-skills-cli
- Bedekbyte: https://www.bedekbyte.com

---

## Ready for More?

The Free CLI is just the beginning.

When your workflows require OpenAPI 3.1, mock servers, response validation, schema diffing, interactive documentation, or code-first generation, OpenAPI Skills Pro extends the same schema-centered approach.

[Explore OpenAPI Skills Pro](https://github.com/tzurp/openapi-skills-pro)