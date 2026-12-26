
# Verification


## Properties

Name | Type
------------ | -------------
`id` | string
`object` | string
`status` | [VerificationStatus](VerificationStatus.md)
`customerRef` | string
`chain` | string
`expectedAddress` | string
`url` | string
`redirectUrl` | string
`metadata` | { [key: string]: any; }
`createdAt` | Date
`expiresAt` | Date
`submittedAt` | Date
`completedAt` | Date
`address` | string
`wireChain` | string
`signatureFormat` | string
`method` | string
`wallet` | string
`proves` | string
`statement` | string
`checks` | Array&lt;string&gt;
`onChainChecks` | Array&lt;string&gt;
`xpub` | [VerificationXpub](VerificationXpub.md)
`failureReason` | string
`statementNote` | string
`language` | string
`aiReview` | [AiReview](AiReview.md)
`testPayment` | [TestPayment](TestPayment.md)
`review` | [Review](Review.md)

## Example

```typescript
import type { Verification } from '@addressproofs/sdk'

// TODO: Update the object below with actual values
const example = {
  "id": ver_3kQ9mT2xLp8VwR4nYc6b,
  "object": null,
  "status": null,
  "customerRef": null,
  "chain": null,
  "expectedAddress": null,
  "url": https://verify.addressproofs.com/#v=ver_3kQ9dX2mPq7a&k=9f8c1e0b6d4a2c7e5f3b1a9d8c6e4f2a,
  "redirectUrl": null,
  "metadata": null,
  "createdAt": null,
  "expiresAt": null,
  "submittedAt": null,
  "completedAt": null,
  "address": null,
  "wireChain": null,
  "signatureFormat": null,
  "method": null,
  "wallet": null,
  "proves": null,
  "statement": null,
  "checks": null,
  "onChainChecks": null,
  "xpub": null,
  "failureReason": null,
  "statementNote": null,
  "language": null,
  "aiReview": null,
  "testPayment": null,
  "review": null,
} satisfies Verification

console.log(example)

// Convert the instance to a JSON string
const exampleJSON: string = JSON.stringify(example)
console.log(exampleJSON)

// Parse the JSON string back to an object
const exampleParsed = JSON.parse(exampleJSON) as Verification
console.log(exampleParsed)
```

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


