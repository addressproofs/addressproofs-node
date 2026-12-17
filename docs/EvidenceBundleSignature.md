
# EvidenceBundleSignature


## Properties

Name | Type
------------ | -------------
`algorithm` | string
`keyId` | string
`keysUrl` | string
`signedContent` | string
`value` | string

## Example

```typescript
import type { EvidenceBundleSignature } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "algorithm": null,
  "keyId": null,
  "keysUrl": null,
  "signedContent": null,
  "value": null,
} satisfies EvidenceBundleSignature

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as EvidenceBundleSignature
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


