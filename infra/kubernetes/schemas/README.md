# Vendored Kubernetes schemas

These JSON Schemas are pinned inputs for the VDO.ai worker manifest validation workflow.

- Kubernetes schema version: `1.32.0-standalone-strict`
- Upstream: [yannh/kubernetes-json-schema](https://github.com/yannh/kubernetes-json-schema)
- Upstream source commit: `d1c4696e4196b30341bd6831f1eaead0585ce936`
- Files are stored locally so CI validation does not depend on downloading schemas from a CDN or raw-content host.

The bundle contains the schemas for the exact built-in resource kinds rendered by `infra/kubernetes/base`: Namespace, ServiceAccount, ConfigMap, PersistentVolumeClaim, Service, Deployment, Ingress and NetworkPolicy.

When changing Kubernetes API versions or adding resource kinds:

1. Select the corresponding `<version>-standalone-strict` schema directory from the upstream repository.
2. Update the vendored files and this source revision together.
3. Update the Kubernetes version used by `kubectl` and `kubeconform` in the validation workflow.
4. Keep the full Kustomize render and strict kubeconform job enabled; do not replace schema errors with `-ignore-missing-schemas`.

This is offline structural schema validation. It is not a server-side dry run, admission-policy test, cluster compatibility test, or evidence that a Kubernetes cluster is configured.
