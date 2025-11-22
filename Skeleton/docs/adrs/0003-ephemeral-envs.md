# ADR 0003: Ephemeral Environment Readiness

## Decision
Design config to be environment-agnostic and parameterized so preview/ephemeral environments can be spun up with varying real/fake services and datasets.

## Context
We plan to run multiple parallel environments (feature branches, test scenarios) with different mixes of real/fake dependencies.

## Consequences
- All URLs, secrets, and service modes are env-based; no baked hostnames.
- Docker compose overlays can define variants (CI, preview) without editing base files.
- Seeds accept `DATASET` to load deterministic data per environment.
- Apps are stateless containers; ready for preview deployments.
