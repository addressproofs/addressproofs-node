
# WebhookEventData


## Properties

Name | Type
------------ | -------------
`verification` | [Verification](Verification.md)

## Example

```typescript
import type { WebhookEventData } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "verification": null,
} satisfies WebhookEventData

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WebhookEventData
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


