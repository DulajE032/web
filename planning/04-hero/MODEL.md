# Interactive hardware model

The hero reuses the supplied Three.js geometry for the central hub, wireless sensor, soil probes and wireless data path. A demonstration label keeps example temperature and soil moisture readings clearly identified. Visitors can drag horizontally or use the two rotation buttons. Vertical touch gestures scroll the page.

The component is in [Hardware3D.tsx](../../website/src/components/Hardware3D.tsx). Its nine text keys are defined in [English](../../website/src/locales/model-en.json) and [Sinhala](../../website/src/locales/model-si.json). The language provider registers these under the model key. The hero should load the component through a client-only dynamic import.

The canvas resizes to its container. Animation stops when reduced motion is requested, the model leaves the viewport, or the page is hidden. Without WebGL, visitors see the supplied product logo and a localized description. On unmount, the component disconnects observers, removes event listeners and releases rendering resources.

A source check verified that the original geometry and connection curve are present, all nine rendered translation keys match both dictionaries, and every Sinhala value contains Sinhala script. Actual device graphics performance and touch behavior require browser and device checks.