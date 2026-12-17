
# Coverage


## Properties

Name | Type
------------ | -------------
`object` | string
`verification` | string
`address` | string
`covered` | boolean
`path` | string
`reason` | string

## Example

```typescript
import type { Coverage } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "object": null,
  "verification": null,
  "address": null,
  "covered": null,
  "path": null,
  "reason": null,
} satisfies Coverage

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Coverage
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


