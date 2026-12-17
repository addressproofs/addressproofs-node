
# EvidenceBundle

Signed record of one verification. Verify `signature` over the canonical JSON of every field except `digest` and `signature` (see the evidence docs).

## Properties

Name | Type
------------ | -------------
`object` | string
`version` | number
`organization` | string
`verification` | { [key: string]: any; }
`issuedAt` | Date
`expiresAt` | Date
`submittedAt` | Date
`completedAt` | Date
`subject` | { [key: string]: any; }
`statement` | string
`proofAsReceived` | { [key: string]: any; }
`verificationResult` | { [key: string]: any; }
`failureReason` | string
`serverTime` | Date
`digest` | [EvidenceBundleDigest](EvidenceBundleDigest.md)
`signature` | [EvidenceBundleSignature](EvidenceBundleSignature.md)

## Example

```typescript
import type { EvidenceBundle } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "object": null,
  "version": null,
  "organization": null,
  "verification": null,
  "issuedAt": null,
  "expiresAt": null,
  "submittedAt": null,
  "completedAt": null,
  "subject": null,
  "statement": null,
  "proofAsReceived": null,
  "verificationResult": null,
  "failureReason": null,
  "serverTime": null,
  "digest": null,
  "signature": null,
} satisfies EvidenceBundle

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EvidenceBundle
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


