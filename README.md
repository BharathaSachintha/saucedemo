# SauceDemo Testing Framework with Playwright[![Codacy Badge](https://app.codacy.com/project/badge/Grade/aa94e04874154ff2bb3d42f2b600ac55)](https://www.codacy.com/gh/rampatra/jbot/dashboard?utm_source=github.com&amp;utm_medium=referral&amp;utm_content=rampatra/jbot&amp;utm_campaign=Badge_Grade)

A Playwright and TypeScript based automation framework for validating the SauceDemo application end to end. The framework is designed for maintainability and scale, using JSON locators, page element files, service-layer actions, and reusable utilities to support stable coverage across login, inventory, cart, checkout, and validation scenarios.

## Project Structure

```
tests/
├── fixtures/
│   ├── config/                                   - Stores configuration data (e.g., login details)
│   ├── locators/                                 - Contains page element locators
│   └── variableList/                             - Stores master data / static UI reference values
├── function/                                     - Contains page elements and service layer
├── support/
│   ├── log/
│   │   └── logger.ts                             - Centralized test logging utility
│   ├── randomDataGenerator/
│   │   └── dataGenerator.ts                      - Dynamic data generation helpers
│   └── utils/
│       ├── playwrightUtils.ts                    - Shared Playwright action wrappers
│       └── variableList/                         - Utility layer to fetch and return master data values from source
└── testcases/
    ├── scenarioApplitoolsLevel.spec.ts           - Visual and UI validation with Applitools
    └── scenarioBrowserLevel.spec.ts              - Functional browser-level end-to-end coverage

playwright.config.ts                              - Playwright configuration, environment setup, retries, and reporters
.env                                              - Environment variables such as BASE_URL and APPLITOOLS_API_KEY
package.json                                      - Project scripts and dependencies
```

## Architecture Flow

```
JSON Locators  →  Element Files  →  Service Files  →  Spec File
                                         ↑
                       Playwright Utils / Logger / Data Generator / Config
```

| Layer | Responsibility |
|---|---|
| **JSON Locators** | Maintain selectors in one place to reduce duplication and simplify updates |
| **Element Files** | Read locator definitions and expose page-specific locator accessors |
| **Service Files** | Encapsulate user actions, workflows, and reusable page behavior |
| **Spec File** | Focus on assertions, validations, and business-critical scenarios |

## Key Components

### Service Layer

- Handles business logic and reusable user actions across the application.
This layer manages core workflows such as login, product interactions, cart operations, and checkout processes, ensuring test steps remain modular and maintainable. checks

### Element Layer

- Provides centralized access to UI element locators using JSON-based configuration.
This layer maps application elements and enables separation of locators from test logic, improving readability and ease of maintenance.

### Test Data & Variable Management

- `fixtures/config/` → Stores environment-specific test data (e.g., login details)
- `fixtures/variableList/` → Stores master/static UI reference values (e.g., labels, expected texts, constants)

This approach ensures:

- No hardcoded values in test scripts
- Easy updates without modifying core framework code
- Better maintainability and scalability across environments

### Support Utilities

- `playwrightUtils.ts`: Centralizes common Playwright actions such as navigation, click, fill, wait, text retrieval, and visibility checks
- `logger.ts`: Provides structured logging to improve traceability and troubleshooting during execution
- `dataGenerator.ts`: Generates reusable dynamic data for checkout and validation scenarios
- `variableList utils`: Provides helper methods to retrieve and manage master data from centralized sources

### Test Cases

- `scenarioBrowserLevel.spec.ts`: Validates core end-to-end user flows including login, inventory, cart, checkout, and key functional assertions
- `scenarioApplitoolsLevel.spec.ts`: Validates critical UI states using Applitools visual checkpoints alongside Playwright execution

## Framework Features

- **Layered Architecture**: Clear separation between locators, services, utilities, and test specifications
- **Centralized Locators**: JSON-based selectors simplify maintenance and updates
- **Config-Driven Test Data**: All test data and UI reference values are externalized (no hardcoding in scripts)
- **Reusable Utilities**: Common browser actions are abstracted to reduce duplication
- **Scalable Data Management**: Master data and dynamic data are handled separately for flexibility
- **Visual Testing Integration**: Applitools enables visual validation of key user journeys
- **Environment Configuration**: Runtime values are managed via .env and Playwright config
- **Execution Reliability**: Retries, traces, and structured logging improve stability and debugging
- **AI-Assisted Workflow**: ChatGPT, GitHub Copilot (MCP), Codex, Applitools, and SelectorHub were used to accelerate development, validation, and selector optimization


## Environment Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables in `.env` file:

```env
BASE_URL=https://www.xxxxxxxx.xxx
APPLITOOLS_API_KEY=your_applitools_api_key
```

## Test Execution

Run the functional browser-level test scenario:

```bash
npm run test:browser
```

Run the Applitools visual validation scenario:

```bash
npm run test:applitools
```

Run both scenarios directly with Playwright:

```bash
npx playwright test tests/testcases/scenarioBrowserLevel.spec.ts tests/testcases/scenarioApplitoolsLevel.spec.ts
```

View the HTML test report:

```bash
npx playwright show-report
```

If the report port is in use, specify a different port:

```bash
npx playwright show-report --port 9324
```


### Contributors

<table border="0">
  <tr>
    <td width=25%">
 <div class="card-body">
    <p>Project Ownership:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>     
<a href="" class="btn btn-primary">View Profile</a>
 <td width=25%">
<div class="card-body">
<p>Design & Infrastructure:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>     
<a href="" class="btn btn-primary">View Profile</a>
 <td width=25%">
<div class="card-body">
<p>Scope & Management:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>      
<a href="" class="btn btn-primary">View Profile</a>

 <td width=25%">
<div class="card-body">
<p>Documentation(s):</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>      
<a href="" class="btn btn-primary">View Profile</a>

</td>
  </tr>
<tr>
    <td width=25%">
 <div class="card-body">
<p>Development / System Integrations:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>     
<a href="" class="btn btn-primary">View Profile</a>

<td width=20%">
<div class="card-body">
<p>Test Cases / QA:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>      
<a href="" class="btn btn-primary">View Profile</a>

<td width=20%">
<div class="card-body">
<p>Scripting:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>  
<a href="" class="btn btn-primary">View Profile</a>
</td>

 <td width=20%">
<div class="card-body">
<p>DevOps:</p>
    <h5 class="card-title">Bharatha Sachintha</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>  
<a href="" class="btn btn-primary">View Profile</a>
</td>

  </tr>
 </table>

### Releases

<table border="0">
  <tr>
    <td>
 <div class="card-body">
    <h5 class="card-title">Initial Release</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>     
 <td >
 <div class="card-body">
    <h5 class="card-title">27 Mar 2026</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>   
<td >
 <div class="card-body">
    <h5 class="card-title">Foundation setup for SauceDemo Playwright framework</h5>
    <a href="#" class="btn btn-primary"></a>
  </div> 
</tr>

<tr>
    <td>
 <div class="card-body">
    <h5 class="card-title">V1.01.00</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>     
 <td >
 <div class="card-body">
    <h5 class="card-title">27 Mar 2026</h5>
    <a href="#" class="btn btn-primary"></a>
  </div>   
<td >
 <div class="card-body">
    <h5 class="card-title">Functional and visual coverage for login, inventory, cart, and checkout flows</h5>
    <a href="#" class="btn btn-primary"></a>
  </div> 
</tr>

 </table>
