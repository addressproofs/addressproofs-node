
# WebhookEvent

The body POSTed to your webhook endpoint. Check the AddressProofs-Signature header before trusting it.

## Properties

Name | Type
------------ | -------------
`id` | string
`type` | [WebhookEventType](WebhookEventType.md)
`created` | number
`data` | [WebhookEventData](WebhookEventData.md)

## Example

```typescript
import type { WebhookEvent } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "id": null,
  "type": null,
  "created": null,
  "data": null,
} satisfies WebhookEvent

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as WebhookEvent
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


