
# AiReview

Screenshot proofs: the advisory AI check, when the organization turned it on. It never decides the result.

## Properties

Name | Type
------------ | -------------
`model` | string
`at` | Date
`findings` | [AiReviewFindings](AiReviewFindings.md)
`addressMatch` | boolean
`app` | [AiReviewApp](AiReviewApp.md)
`error` | string
`inferenceGeo` | string

## Example

```typescript
import type { AiReview } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "model": null,
  "at": null,
  "findings": null,
  "addressMatch": null,
  "app": null,
  "error": null,
  "inferenceGeo": null,
} satisfies AiReview

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as AiReview
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


