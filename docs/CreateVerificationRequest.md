
# CreateVerificationRequest


## Properties

Name | Type
------------ | -------------
`customerRef` | string
`chain` | string
`expectedAddress` | string
`redirectUrl` | string
`metadata` | { [key: string]: any; }
`statementNote` | string
`expiresInMinutes` | number
`language` | string

## Example

```typescript
import type { CreateVerificationRequest } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "customerRef": cust_8213,
  "chain": ethereum,
  "expectedAddress": null,
  "redirectUrl": null,
  "metadata": null,
  "statementNote": null,
  "expiresInMinutes": null,
  "language": null,
} satisfies CreateVerificationRequest

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as CreateVerificationRequest
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


