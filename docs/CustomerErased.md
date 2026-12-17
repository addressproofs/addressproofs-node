
# CustomerErased


## Properties

Name | Type
------------ | -------------
`customerRef` | string
`deletedVerifications` | number
`purgedAfterDays` | number

## Example

```typescript
import type { CustomerErased } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "customerRef": null,
  "deletedVerifications": null,
  "purgedAfterDays": null,
} satisfies CustomerErased

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CustomerErased
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


