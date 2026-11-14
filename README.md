
# OpenAPI Skills

### Give AI agents focused schema results instead of repeatedly providing full API specifications—through the same CLI developers use.

OpenAPI Skills is an OpenAPI and GraphQL CLI with a Skill bundle that teaches compatible agents to use its schema-backed commands. API specifications can be large, while a task may need only one operation. Reinterpreting the entire document uses context on unrelated details and can lead to missed constraints or guesses. OpenAPI Skills turns schemas into CLI-accessible artifacts, so developers and agents can inspect the same operation details, prepare requests from the contract, and validate schemas. This can reduce repeated context and guesswork and improve accuracy; the impact depends on the task.

**Status:** Actively maintained · **License:** Apache-2.0 ([LICENSE](./LICENSE))

![Legacy downloads](https://img.shields.io/badge/Legacy%20downloads-5347-blue)
![Current npm downloads](https://img.shields.io/badge/dynamic/json?url=https://api.npmjs.org/downloads/point/2020-01-01:2030-01-01/@tzurp/openapi-skills&query=$.downloads&label=Current%20downloads&color=blue)

![OpenAPI Skills CLI](https://raw.githubusercontent.com/tzurp/images/refs/heads/main/openapi-skills.png)

## Why OpenAPI Skills?

The OpenAPI schema is the contract. OpenAPI Skills parses it into local artifacts and exposes operation details through CLI commands. Its Skill bundle teaches compatible agents to use those same commands and schema-derived results, rather than reconstructing API behavior from a prompt. Developers can inspect the same details, reproduce a workflow, and validate against the contract. That shared path reduces guesswork and makes results easier to check.

```text
            OpenAPI schema
                  │
                  ▼
            OpenAPI Skills
            ┌─────┴─────┐
            ▼           ▼
       Developer     AI agent
```

## Features

- Explore operations by method, path, tag, or keyword
- Describe endpoints with full request/response details
- Prepare and send live API requests from OpenAPI schemas—no Postman collections or code required.
- Cookie jar support for managing cookies across requests
- Parse OpenAPI 2.0/3.0.x and GraphQL schemas
- Generate artifacts (`endpoints.json`, `schemas/`)
- Work with multiple API schemas simultaneously (stored under: .openapi-skills/<apiName>/ directory)
- Validate schemas and API responses against response schemas
- Build multi-step scenarios
- Skill bundle for agent-driven workflows (code, tests, clients, docs)

## Free vs. Pro: Choosing the right tool for your workflow

The Free CLI covers schema exploration and everyday API workflows. [OpenAPI Skills Pro](https://github.com/tzurp/openapi-skills-pro) adds OpenAPI 3.1, code-first generation, response validation, version comparison, mock servers, interactive documentation, auto cookies injection and more.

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
| **Distribution** | ``npm install -g`` | Native installers (Windows/macOS/Linux) |

## Quick start

### Install the CLI

```bash
npm install -g @tzurp/openapi-skills
```

### Install the Skill

```bash
openapi-skills install --skills
openapi-skills install --skills --global
```
Choose a supported skill location in the prompt: `.cursor/skills/`, `.agent/skills/`, `.claude/skills/`, `.github/skills/`, or a custom path.

### Generate artifacts from a schema

```bash
openapi-skills generate https://petstore.swagger.io/v2/swagger.json --base-url=https://petstore.swagger.io/v2 --rename petstore
```

This creates:

```
.openapi-skills/
  petstore/
    endpoints.json
    schemas/
```

For single-API commands such as `list`, `request`, `get-env`, and `set-env`,
`--api` may be omitted when exactly one API is installed. If no API is
available, generate one first. If multiple APIs are installed, the CLI lists
their names and asks you to pass `--api <apiName>`.

### Explore the API manually

```bash
openapi-skills list --api petstore --method POST --index 0:10
openapi-skills list --api petstore --method GET --path /pet --tag pet
openapi-skills describe addPet --api petstore
```

### Prepare and execute a request manually

```bash
openapi-skills request addPet --api petstore --force --update-request '{"body.id":1,"body.name":""}' --omit-empty
```

Use `--force-request` to reset only the request artifact from the cached operation schema. `--force` refreshes both the operation schema and the request artifact.

`--omit-empty` removes empty-string values from optional fields using the operation schema; required fields and other values are preserved.

To intentionally remove a specific field, use `"__delete__"` as that field's value with a JSON update option.
> 💡 **Tip for human users**
>
> **You can also edit the request artifact directly for an operation, then run `openapi-skills request` again without `--force`**.
The response is saved in the same folder as the request:

```text
.openapi-skills/
└── petstore/
    └── schemas/
        └── getPetById/
            ├── request.json   ⟵ 💡Edit this request
            └── response.json  ⟵ Response is saved here
```

### Cookie handling

Cookies received from responses are saved per API, but are not automatically attached to later requests. Retrieve an applicable `Cookie` header with `openapi-skills get-env --api <apiName> --cookie-for <operationId>` and pass it with `request --header`. Use `openapi-skills set-env --api <apiName> --clear-cookies` to clear the saved cookies.

### Validate the schema

```bash
openapi-skills generate --validate https://petstore.swagger.io/v2/swagger.json
```

---

## Example agent request

With the Skill bundle installed, a compatible agent can use the CLI to carry out a request such as:

```
In Agent mode write: /openapi-skills make live request to addPet with name "Fluffy" using the schema https://petstore.swagger.io/v2/swagger.json and base url https://petstore.swagger.io/v2
```

The agent can:

- Parse the schema  
- Generate artifacts  
- Index endpoints  
- Prepare the request  
- Set `"name": "Fluffy"`  
- Execute it live  
- Show the response.

### Example questions you can ask the Skill if you feel stuck

You can always ask the skill question to progress in your work. For example:
 - `/openapi-skills what can you do?`
 - `/openapi-skills how do I add an auth token to a live request?`

---

## AI agent integration

The Skill bundle teaches compatible AI agents how to operate this API CLI using natural-language instructions. Agents can:

- Explore OpenAPI and GraphQL schemas and API operations
- Generate client code, tests, documentation, and other artifacts
- Prepare and execute live API requests
- Validate schemas and API responses
- Build multi-step API workflows

### AI agent examples

| Natural language request | CLI/Skill executed |
|--------------------------|--------------------|
| "Make a live request to addPet with name Fluffy." | Live API call via `request --update-request` |
| "Show me the first POST operation." | Explore endpoints via `list` |
| "Describe the addPet operation." | Operation breakdown via `describe` |
| "Validate this API schema." | Schema validation via `generate --validate` |
| "Generate a Jest test for addPet." | Agent writes full Jest test using CLI metadata |
| "Create a Playwright API test for addPet." | Agent generates Playwright test using endpoint + schema |
| "Build a TypeScript API client for this API." | Agent generates typed client functions + models |
| "Create a 3-step scenario: add, fetch, delete pet." | Multi-step workflow via `request` |

Agents combine CLI output with code generation to produce:
- typed API clients  
- integration & contract tests  
- Playwright API tests  
- mocks & fixtures  
- multi-step workflows  
- documentation  

## 🎥 Video demo

A short video clip demonstrating the CLI in action is available here:

[https://github.com/tzurp/openapi-skills-cli/releases/tag/video](https://github.com/tzurp/openapi-skills-cli/releases/tag/video)

## Support

If you run into issues or have questions:

- Report bugs or request features via GitHub Issues: [https://github.com/tzurp/openapi-skills-cli/issues](https://github.com/tzurp/openapi-skills-cli/issues)
- General questions can be sent directly to: [tzur.paldi@outlook.com](mailto:tzur.paldi@outlook.com)
- Check CLI help for up-to-date usage:
  ```bash
  openapi-skills --help
  openapi-skills <command> --help
  ```

> **✨TIP**
>
> When opening an issue or sending an email, include the CLI version, the command you ran, and any relevant logs or schema snippets.

> OpenAPI Skills is not another AI wrapper around APIs. It is a deterministic, schema-centered CLI that gives humans and AI agents a shared way to work with APIs.

## Links

- npm package: [https://www.npmjs.com/package/@tzurp/openapi-skills](https://www.npmjs.com/package/@tzurp/openapi-skills)
- GitHub repository: [https://github.com/tzurp/openapi-skills-cli](https://github.com/tzurp/openapi-skills-cli)
- Bedekbyte: [https://www.bedekbyte.com](https://www.bedekbyte.com)
