# Project Constitution

## Metadata

- **Project Name**: mio-progetto-angular
- **Constitution Version**: 1.0.0
- **Ratified On**: 2026-04-22
- **Last Amended**: 2026-04-22

## Purpose

This constitution defines the non-negotiable engineering and architectural principles for this project.

All specifications, plans, tasks, implementations, and reviews MUST comply with this constitution.  
If a local preference conflicts with this document, this constitution takes precedence.

---

## Core Principles

### I. Angular 21 Standalone First

The application **MUST** be built with Angular 21 using a **standalone-first** architecture.

#### Requirements
- All new components, directives, and pipes **MUST** be standalone.
- New application features **MUST NOT** introduce application-level `NgModule` patterns unless required by an unavoidable legacy or third-party constraint.
- Application bootstrap **MUST** use the standalone application bootstrap approach.
- Component dependencies **MUST** be declared explicitly through local imports.
- New code **SHOULD** prefer modern Angular APIs and patterns over legacy equivalents.

#### Rationale
A standalone-first architecture reduces boilerplate, clarifies dependencies, and improves feature composition and maintainability.

---

### II. Feature-Based Architecture

The codebase **MUST** be organized by business feature, not by technical layer alone.

#### Requirements

- Application code **MUST** be primarily organized under `src/app/features/<feature-name>`.
- Each feature **MUST** own its pages, components, services, models, routes, and tests.
- Shared code **MUST** be limited to truly cross-feature concerns and placed in dedicated shared areas such as `shared/` or `core/`.
- Shared folders **MUST NOT** become generic dumping grounds for unrelated utilities or components.
- Features **MUST** expose clear boundaries and **MUST NOT** depend on the private internals of other features.
- Cross-feature reuse **SHOULD** happen through explicit public APIs.

#### Rationale

Feature-based structure improves modularity, ownership, navigability, and team scalability.

---

### III. Lazy-Loaded Routing by Default

Feature routing **MUST** be lazy-loaded by default.

#### Requirements

- Every top-level feature route **MUST** be lazy-loaded.
- Standalone page routes **SHOULD** use `loadComponent` when appropriate.
- Multi-route feature areas **MAY** use `loadChildren` when that provides a clearer structure.
- Top-level feature code **MUST NOT** be eagerly imported into the main route configuration without documented justification.
- Feature-specific guards, resolvers, and providers **SHOULD** be colocated with the feature they belong to.
- Route structure **MUST** reflect domain boundaries rather than technical implementation details.

#### Rationale

Lazy loading improves startup performance, keeps features isolated, and supports long-term maintainability.

---

### IV. TailwindCSS as the Primary Styling System

The project **MUST** use TailwindCSS as the primary styling approach.

#### Requirements

- New UI work **MUST** be implemented primarily through Tailwind utility classes.
- Global styles **MUST** be limited to resets, tokens, foundational styles, and app-wide conventions.
- Component-level CSS or SCSS **MAY** be used only when Tailwind utilities are not sufficient or would reduce clarity.
- Styling patterns **MUST NOT** diverge into multiple competing systems without explicit architectural approval.
- Design tokens such as spacing, typography, colors, and breakpoints **SHOULD** be centralized and consistently applied.
- Repeated utility combinations **SHOULD** be abstracted carefully only when doing so improves readability and reuse.

#### Rationale

TailwindCSS promotes consistency, speed, and predictable styling across the application.

---

### V. Mandatory Unit Testing

All non-trivial behavior **MUST** be covered by unit tests.

#### Requirements

- Every new service, pipe, validator, utility, and non-trivial function **MUST** have unit tests.
- Every component containing meaningful logic **MUST** have tests covering rendering, inputs, outputs, interactions, and relevant state transitions.
- Every bug fix **MUST** include at least one regression test.
- Routing-related behavior **MUST** be tested when feature behavior depends on navigation, guards, route params, or resolvers.
- A feature **MUST NOT** be considered complete if only happy-path behavior is tested.
- Tests **MUST** be deterministic, readable, and behavior-focused.

#### Rationale

Mandatory unit testing reduces regressions, improves refactor confidence, and protects business behavior over time.

---

### VI. Strict Linting and Static Quality Gates

Strict static analysis **MUST** be enforced for all project code.

#### Requirements

- TypeScript strict mode **MUST** be enabled.
- Angular template strictness **MUST** be enabled.
- Linting **MUST** pass with zero errors before merge.
- Inline disabling of lint rules **MUST NOT** be routine practice and requires a clear justification when used.
- Use of `any`, unsafe casts, arbitrary non-null assertions, and silent workarounds **SHOULD** be avoided and justified only when strictly necessary.
- Dead code, commented-out implementation code, and unused artifacts **MUST NOT** remain in merge-ready branches.
- Continuous integration **MUST** enforce linting and unit tests as minimum quality gates.

#### Rationale

Strict quality gates improve code reliability, readability, and long-term maintainability.

---

### VII. Clear Separation of Responsibilities

Responsibilities inside each feature **MUST** remain explicit and well-separated.

#### Requirements

- Page-level components **SHOULD** orchestrate feature behavior and composition.
- Presentational components **SHOULD** focus on rendering and explicit inputs/outputs.
- Data access, API communication, and transformation logic **MUST** reside in services, adapters, or dedicated domain utilities.
- Business rules **MUST NOT** be spread across unrelated UI components.
- Models intended for transport and models intended for domain behavior **SHOULD** be separated when the distinction matters.
- A feature **MUST NOT** import deep internal files from another feature.

#### Rationale

Clear responsibility boundaries reduce coupling and make the application easier to evolve safely.

---

## Delivery Standards

### Definition of Done

A change is considered done only when:

1. it complies with all constitution principles;
2. required tests are present and passing;
3. lint and static quality checks pass;
4. no unjustified eager loading is introduced;
5. feature boundaries remain intact;
6. TailwindCSS is used consistently;
7. any exception to this constitution is documented.

### Pull Request Expectations

Every pull request **MUST**:

- identify the affected feature;
- explain any architectural impact;
- describe test coverage added or updated;
- declare any constitution exception;
- remain focused on a coherent scope.

### Allowed Exceptions

Exceptions are allowed only when:

- there is a real and verifiable technical constraint;
- the compliant alternative is unreasonably costly or impossible;
- the exception is explicitly documented in the pull request and, when structural, in the implementation plan.

Undocumented exceptions are non-compliant by default.

### Specification and Plan Separation

- Specifications **MUST** describe primarily **what** is needed and **why**.
- Plans **MUST** describe **how** the solution will be implemented.
- Implementation details **MUST NOT** leak into functional requirements unless they are genuine project constraints.

---

## Governance

### Amendment Process

Changes to this constitution require:

1. an explicit proposal;
2. a clear explanation of impact on architecture, implementation, or testing;
3. a version update following semantic versioning;
4. related updates to dependent templates or project guidance when necessary.

### Versioning Policy

The constitution version **MUST** follow Semantic Versioning:

- **MAJOR**: incompatible changes to existing principles or governance;
- **MINOR**: new principles or materially expanded requirements;
- **PATCH**: clarifications, wording fixes, or non-semantic refinements.

### Compliance Review

All planning, implementation, and review activities **MUST** include a constitution compliance check.

At minimum, compliance review **MUST** verify:

- standalone-first Angular architecture;
- lazy loading for top-level features;
- feature-based structure and boundaries;
- mandatory unit test coverage;
- strict linting and static checks;
- consistent TailwindCSS usage.

### Enforcement

Any change that violates this constitution without a documented exception **MUST NOT** be considered ready for merge.