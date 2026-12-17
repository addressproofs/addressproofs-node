
# AiReviewFindings


## Properties

Name | Type
------------ | -------------
`walletApp` | string
`appKind` | string
`addressesVisible` | Array&lt;string&gt;
`declaredAddressShown` | string
`codeShown` | boolean
`editingSigns` | Array&lt;string&gt;
`assessment` | string
`summary` | string

## Example

```typescript
import type { AiReviewFindings } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "walletApp": null,
  "appKind": null,
  "addressesVisible": null,
  "declaredAddressShown": null,
  "codeShown": null,
  "editingSigns": null,
  "assessment": null,
  "summary": null,
} satisfies AiReviewFindings

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiReviewFindings
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


