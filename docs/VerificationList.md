
# VerificationList


## Properties

Name | Type
------------ | -------------
`object` | string
`data` | [Array&lt;Verification&gt;](Verification.md)
`hasMore` | boolean
`nextCursor` | string

## Example

```typescript
import type { VerificationList } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "object": null,
  "data": null,
  "hasMore": null,
  "nextCursor": null,
} satisfies VerificationList

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as VerificationList
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


