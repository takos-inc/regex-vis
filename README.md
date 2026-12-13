# Regex Vis for Takosumi / Takoform Edge

An interactive visual regular expression editor and railroad-diagram visualizer for building, understanding, and testing regex patterns in the browser.

This repository is a Takosumi-packaged fork of [Bowen7/regex-vis](https://github.com/Bowen7/regex-vis) by Bowen, licensed under the **MIT** license.

## Deployment Architecture (Static-Only `WorkerVersion`)

This package deploys Regex Vis to [Takosumi](https://takosumi.com) / Takoform Edge using a **true static-only `WorkerVersion`** (`handlers = []`, `run_worker_first = false`, zero Worker code bundles, zero WfP scripts):

- Built directly from upstream source into `deploy/takoform-edge-v1/artifacts/assets/`.
- Pinned via an immutable SHA-256 `StaticAssetBundle/1.0.0` manifest (`deploy/takoform-edge-v1/artifacts/assets-manifest.json`).
- OpenTofu module in `deploy/takoform-edge-v1/` targeting `registry.opentofu.org/takos-inc/edge` (`~> 1.0`).
- Runs 100% client-side in your browser — no backend server or external storage required.

## Upstream & License

- **Upstream repository**: https://github.com/Bowen7/regex-vis
- **Upstream author / copyright**: Bowen
- **License**: MIT (see upstream license file in this repository)
