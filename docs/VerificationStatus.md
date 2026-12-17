
# VerificationStatus

pending: waiting for the customer. awaiting_payment: a test payment was declared and we\'re watching the chain. verified, needs_review, failed: the result. expired: the link ran out. canceled: you canceled it.

## Properties

Name | Type
------------ | -------------

## Example

```typescript
import type { VerificationStatus } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
} satisfies VerificationStatus

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VerificationStatus
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


