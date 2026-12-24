# Bruno acceptance

Plan digest `sha256:d56e04b4f158eb64c639a7f105ca35576e07df6187e7bcc6d46a0b71bbdca19f`. The collection runs with official Bruno CLI 4.3.0 in its safe sandbox.

Pass `--env-var "host=$BRUNO_TEST_HOST"` to target a different test service origin. Set `BRUNO_TEST_HOST` to that origin, for example `http://127.0.0.1:8080`. Evidence manages `environments/test.bru` and its business clocks.

## Local test credentials

Match each credential to its role reference and identity slot below. Append one `--env-var "<Bruno variable>=$LOCAL_TEST_CREDENTIAL"` per variable used by the flow. Use a separate local credential for the `foreign` slot.

| Bruno variable | Role reference | Identity slot |
| --- | --- | --- |
| `auth_foreign_20ace33fd453d6db` | 6e29fe9b-bb3e-4df6-902c-6423c768ede3 | `foreign` |
| `auth_foreign_3257c2687fa6d628` | c2afa6cd-9daf-4204-9d96-31538163d630 | `foreign` |
| `auth_primary_03b0c095155fa68b` | 555d3226-cad0-423c-99fd-5cdb44e7e3fb | `primary` |
| `auth_primary_0a35856f20b0ed37` | e1f6d52e-15bb-43f7-b4ca-dd820792bc96 | `primary` |
| `auth_primary_0f6cce20e6dedbf8` | a1fc65c5-d95b-464f-8bd8-8d9d51a6b616 | `primary` |
| `auth_primary_175415e6203a7131` | 79ffceca-8e90-4a24-9062-883dd3c90a89 | `primary` |
| `auth_primary_20ace33fd453d6db` | 6e29fe9b-bb3e-4df6-902c-6423c768ede3 | `primary` |
| `auth_primary_22e3b75ab0178f54` | 25d90c68-f337-4886-a247-269b8e696125 | `primary` |
| `auth_primary_2dc6d552f59ac945` | 5100af53-f0fd-4854-8d43-2374fc8b6906 | `primary` |
| `auth_primary_2e055434b428483b` | ba6dec36-43a2-4703-975e-d4e276e0395c | `primary` |
| `auth_primary_3257c2687fa6d628` | c2afa6cd-9daf-4204-9d96-31538163d630 | `primary` |
| `auth_primary_3d30a09e8f28fc8a` | 7f5c8762-d57c-48fe-9520-f3edb59f025c | `primary` |
| `auth_primary_61690bf1dc04932f` | b9723a5c-d8fe-46d4-becf-c5100a82f189 | `primary` |
| `auth_primary_71265530dcf2368c` | 94a1e292-d17d-4c02-a53e-fb94a3652ac2 | `primary` |
| `auth_primary_8dd9c062e25c9e39` | role.unauthorized | `primary` |
| `auth_primary_9284edbc6a84132f` | b7d613d9-ac4b-424c-8d79-06ea5a3d8504 | `primary` |
| `auth_primary_a9673baf18856ce7` | 6220e4e1-2a61-45be-8935-aa889a6fed1b | `primary` |
| `auth_primary_b02dbdb041994f87` | 051ebf10-a0dc-4b8d-91a5-b184699ed8a3 | `primary` |
| `auth_primary_b8ffec92cf724403` | 12027a38-2680-4e94-8b4c-c145e5338ff9 | `primary` |
| `auth_primary_dba15cff09ae9c01` | b555ae4f-eea2-4513-8dbd-580a1052dcb3 | `primary` |
| `auth_primary_e6903e124622ea95` | 778ab266-6df6-456c-b41c-b64b4eae5aae | `primary` |
| `auth_primary_e9b9ede16399f05a` | 8f129bb0-ed58-45c1-8bd3-c864f5603322 | `primary` |
| `auth_primary_ea929ae26fbde331` | 88c64d9b-6323-4fa3-befc-7bcdda574070 | `primary` |
| `auth_primary_f9a29a72ecff4517` | 85404c11-56ad-45ce-a119-dd1476045262 | `primary` |
| `auth_primary_ff96b8c9127b2567` | 52e74955-c091-4203-b4d2-815b4c643c67 | `primary` |

From the collection directory, run one flow with `bru run <tier>/<flow> --env test --sandbox safe --bail --env-var "host=$BRUNO_TEST_HOST"`. Each flow folder has the scenario name in its metadata.

Reset the test ledger and reload seeds before each independent flow, including derived flows and retries. When isolation is manual, run one folder at a time.

## Commands from the project root

Use tier commands when the test environment provides per-flow isolation.

- smoke (4 flows, 35 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke -r --env test --bail)
  ```

- happy (42 flows, 5029 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 10-happy-path -r --env test)
  ```

- ruleCounterexamples (3 flows, 236 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 20-rule-counterexamples -r --env test)
  ```

- full (406 flows, 33390 mapped requests)

  ```sh
  (cd .evidence/acceptance && npx @usebruno/cli run 00-smoke 10-happy-path 20-rule-counterexamples 30-derived-neg -r --env test)
  ```

## Assertion coverage and failure lookup

`bruno-tool-binding.json` maps each flow and occurrence to its ordered requests, negative-case source, and obligation IDs. The full ID is the percent-encoded flow ID, a slash, the percent-encoded occurrence ID, a slash, and the obligation suffix. `requestCount` is the end of the occurrence’s request prefix. `unsupported` lists obligations requiring formal acceptance.

0 flows require the native runner.
- Use formal acceptance for idempotency, true concurrency, async polling, and full response-schema obligations. Prefixes stop after a failing request.
- Location and generated identity checks in Bruno cover conventional ASCII HTTP(S) hostnames and dotted-decimal IPv4. Full URL semantics, including IPv6, internationalized or escaped hostnames, and noncanonical address syntax, require formal acceptance.
- Request counts cover plan-mapped requests. The collection can also contain auxiliary summary checks.

Use the failed request name and its assertion to locate the occurrence. From the project root, open `.evidence/delivery/implementation/manifest.json` to find a capability's slice key. Look up that key under `bySlice` in `bruno-tool-binding.json` for runnable prefixes and negative cases. `.evidence/delivery/implementation/triage.json` lists common failure causes.
