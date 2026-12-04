# Content, asset and release architecture

## 1. Content model

Authoring sources are distinct from published release packages. A release contains immutable course/challenge versions, outcomes, prerequisites, lesson assets, assessment blueprint references, source snapshots, licences, localisation, accessibility metadata, rubrics, model solutions, safety boundaries and test evidence. Learner records point to the exact release version used.

## 2. Authoring lifecycle

`draft → peer_review → subject_review → assessment_review → safety/accessibility_review → approved → built → verified → published → superseded/withdrawn`. Roles and approvals are recorded. A withdrawn release remains verifiable for historical learner records but is not newly assigned. Emergency security withdrawal has an expedited path and incident record.

## 3. Content package manifest

Every package includes stable ID, semantic version, owner, academy, competency/outcome mappings, prerequisites, locale, publication date, source versions, asset digests, licence metadata, accessibility metadata, assessment references, lab references, build tool/version, review approvals and signature/provenance. Generated pages and encrypted content derive from the manifest; no parallel hand-maintained catalogue is authoritative.

## 4. Asset supply chain

Images, VM images, containers, datasets, scripts, binaries, fonts, videos and documents have origin, licence, checksum, scan result, version, source and permitted use. Executable assets are scanned and tested in isolation. Image builds are reproducible where feasible and have SBOM/signatures. Third-party content is not redistributed without licence permission. User uploads are quarantined until validation.

## 5. Content security

Paid content encryption is one layer, not a complete DRM guarantee. Keys are purpose-separated, versioned and managed; plaintext delivery is acknowledged as copyable after legitimate access. Secure summative content remains server-side where secrecy is necessary. Never put answer keys, hidden scenario solutions or signing secrets into public bundles.

## 6. Accessibility and localisation

Every release declares language, reading level where relevant, captions/transcripts, keyboard and screen-reader support, alternative formats, colour/contrast review, reduced-motion behaviour, cognitive accessibility and assessment accommodations. Localised content has translator and subject-matter review; legal/technical statements have jurisdiction and effective dates.

## 7. Quality and release gate

Schema validation; source and licence checks; broken-link check; content accuracy review; lesson outcome coverage; question/item lint plus expert review; lab positive/negative controls; assessment blueprint; accessibility; security/safety; build reproducibility; manifest integrity; reviewer sign-off. Public catalogue and generated pages derive from the same release registry.
