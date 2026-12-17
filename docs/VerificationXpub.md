
# VerificationXpub

Whole-wallet proofs: the extended public key and the path that signed.

## Properties

Name | Type
------------ | -------------
`key` | string
`path` | string

## Example

```typescript
import type { VerificationXpub } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "key": null,
  "path": null,
} satisfies VerificationXpub

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VerificationXpub
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


