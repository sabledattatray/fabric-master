# Security Policy

## Local-First Privacy Architecture

Fabric Master runs calculations, scenario storage, and telemetry parsing locally in your browser by default. Scenario JSON exports, CSV telemetry imports, and architecture diagrams are not transmitted to external servers unless you explicitly invoke an optional AI Advisor provider.

## Reporting a Vulnerability

If you discover a security issue (such as XSS in report/SVG generation, unsafe JSON/CSV parsing, or dependency vulnerabilities), please report it responsibly via GitHub Security Advisories or by contacting the maintainer directly at https://dattasable.com rather than opening a public issue with exploit details.

## Security Controls

- All scenario imports are validated with strict Zod schemas (`ScenarioSchema`) and capped at 512 KB.
- Printable HTML decision reports escape user-supplied metadata and scenario fields.
- Production deployments enforce `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, and `upgrade-insecure-requests`.
