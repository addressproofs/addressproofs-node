# @addressproofs/sdk@1.1.1

## Quick start

```sh
npm install @addressproofs/sdk
```

Create an API key in the dashboard and set `ADDRESSPROOFS_API_KEY`.

```ts
import { Configuration, VerificationsApi } from "@addressproofs/sdk";

const verifications = new VerificationsApi(
  new Configuration({ accessToken: process.env.ADDRESSPROOFS_API_KEY }),
);

// 1. Create a verification for your customer and send them its link.
const verification = await verifications.createVerification({
  createVerificationRequest: { customerRef: "cust_8213", chain: "bitcoin" },
});
console.log(verification.id, verification.url);
```

When the customer has signed, we POST the result to your webhook endpoint. Check
the signature on the **raw** body before you trust it:

```ts
import { verifyWebhook, WebhookEventFromJSON, type WebhookEvent } from "@addressproofs/sdk";

// 2. Your webhook endpoint (answer 400 when this returns null).
export async function handleWebhook(rawBody: string, signature: string | null): Promise<WebhookEvent | null> {
  const secret = process.env.ADDRESSPROOFS_WEBHOOK_SECRET!;
  if (!(await verifyWebhook(rawBody, signature, secret))) return null;
  const event = WebhookEventFromJSON(JSON.parse(rawBody));
  // event.id stays the same on retries: use it to skip duplicates.
  if (event.type === "verification.verified") {
    console.log("verified", event.data.verification?.address);
  }
  return event;
}
```

With Express, read the body raw: `app.post("/webhooks/addressproofs", express.raw({ type: "*/*" }), …)`
and pass `req.body.toString("utf8")` and `req.get("AddressProofs-Signature")`.

```ts
// 3. Later: the result, and the signed evidence bundle for your records.
const result = await verifications.getVerification({ id: verification.id });
const evidence = await verifications.getVerificationEvidence({ id: verification.id });
console.log(result.status, evidence.signature?.keyId);
```

Errors throw a `ResponseError` whose body is `{ "error": { "type", "message", "param" } }`:

```ts
import { ResponseError } from "@addressproofs/sdk";

try {
  await verifications.cancelVerification({ id: verification.id });
  await verifications.cancelVerification({ id: verification.id }); // already canceled
} catch (e) {
  if (!(e instanceof ResponseError)) throw e;
  const { error } = await e.response.json();
  console.log(e.response.status, error.type, error.message); // 409 conflict …
}
```

Every endpoint and model is documented below and in [`docs/`](docs/).


A TypeScript SDK client for the addressproofs.com API.

## Usage

First, install the SDK from npm.

```bash
npm install @addressproofs/sdk --save
```

Next, try it out.


```ts
import {
  Configuration,
  CustomersApi,
} from '@addressproofs/sdk';
import type { CloseCustomerOperationRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CustomersApi(config);

  const body = {
    // CloseCustomerRequest
    closeCustomerRequest: ...,
  } satisfies CloseCustomerOperationRequest;

  try {
    const data = await api.closeCustomer(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```


## Documentation

### API Endpoints

All URIs are relative to *https://addressproofs.com/api/v1*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*CustomersApi* | [**closeCustomer**](docs/CustomersApi.md#closecustomeroperation) | **POST** /customers/close | Record that a customer relationship ended
*CustomersApi* | [**eraseCustomer**](docs/CustomersApi.md#erasecustomer) | **POST** /customers/erase | Erase a customer\&#39;s records
*CustomersApi* | [**reopenCustomer**](docs/CustomersApi.md#reopencustomer) | **POST** /customers/reopen | Undo a customer closure
*CustomersApi* | [**restoreCustomer**](docs/CustomersApi.md#restorecustomer) | **POST** /customers/restore | Restore an erased customer\&#39;s records
*VerificationsApi* | [**cancelVerification**](docs/VerificationsApi.md#cancelverification) | **POST** /verifications/{id}/cancel | Cancel a pending verification
*VerificationsApi* | [**checkVerificationCoverage**](docs/VerificationsApi.md#checkverificationcoverage) | **GET** /verifications/{id}/covers | Check whether a verified proof covers an address
*VerificationsApi* | [**createVerification**](docs/VerificationsApi.md#createverificationoperation) | **POST** /verifications | Create a verification
*VerificationsApi* | [**getVerification**](docs/VerificationsApi.md#getverification) | **GET** /verifications/{id} | Get a verification
*VerificationsApi* | [**getVerificationEvidence**](docs/VerificationsApi.md#getverificationevidence) | **GET** /verifications/{id}/evidence | Get the signed evidence bundle
*VerificationsApi* | [**getVerificationScreenshot**](docs/VerificationsApi.md#getverificationscreenshot) | **GET** /verifications/{id}/screenshot | Download the customer\&#39;s screenshot
*VerificationsApi* | [**listVerifications**](docs/VerificationsApi.md#listverifications) | **GET** /verifications | List verifications
*VerificationsApi* | [**reviewVerification**](docs/VerificationsApi.md#reviewverification) | **POST** /verifications/{id}/review | Approve or reject a verification that needs review


### Models

- [AiReview](docs/AiReview.md)
- [AiReviewApp](docs/AiReviewApp.md)
- [AiReviewFindings](docs/AiReviewFindings.md)
- [CloseCustomerRequest](docs/CloseCustomerRequest.md)
- [Coverage](docs/Coverage.md)
- [CreateVerificationRequest](docs/CreateVerificationRequest.md)
- [CustomerClosure](docs/CustomerClosure.md)
- [CustomerErased](docs/CustomerErased.md)
- [CustomerRefRequest](docs/CustomerRefRequest.md)
- [CustomerReopened](docs/CustomerReopened.md)
- [CustomerRestored](docs/CustomerRestored.md)
- [ErrorError](docs/ErrorError.md)
- [EvidenceBundle](docs/EvidenceBundle.md)
- [EvidenceBundleDigest](docs/EvidenceBundleDigest.md)
- [EvidenceBundleSignature](docs/EvidenceBundleSignature.md)
- [ModelError](docs/ModelError.md)
- [Review](docs/Review.md)
- [ReviewRequest](docs/ReviewRequest.md)
- [TestPayment](docs/TestPayment.md)
- [TestPaymentFound](docs/TestPaymentFound.md)
- [Verification](docs/Verification.md)
- [VerificationList](docs/VerificationList.md)
- [VerificationStatus](docs/VerificationStatus.md)
- [VerificationXpub](docs/VerificationXpub.md)
- [WebhookEvent](docs/WebhookEvent.md)
- [WebhookEventData](docs/WebhookEventData.md)
- [WebhookEventType](docs/WebhookEventType.md)

### Authorization


Authentication schemes defined for the API:
<a id="bearerAuth"></a>
#### bearerAuth


- **Type**: HTTP Bearer Token authentication

## About

This TypeScript SDK client supports the [Fetch API](https://fetch.spec.whatwg.org/)
and is automatically generated by the
[OpenAPI Generator](https://openapi-generator.tech) project:

- API version: `1.0.0`
- Package version: `1.1.1`
- Generator version: `7.28.0`
- Build package: `org.openapitools.codegen.languages.TypeScriptFetchClientCodegen`

The generated npm module supports the following:

- Environments
  * Node.js
  * Webpack
  * Browserify
- Language levels
  * ES5 - you must have a Promises/A+ library installed
  * ES6
- Module systems
  * CommonJS
  * ES6 module system

For more information, please visit [https://addressproofs.com/contact](https://addressproofs.com/contact)

## Development

### Building

To build the TypeScript source code, you need to have Node.js and npm installed.
After cloning the repository, navigate to the project directory and run:

```bash
npm run security:check
npm run build
```

### Publishing

Once you've built the package, you can publish it to npm:

```bash
npm publish
```

## License

[Apache-2.0](https://www.apache.org/licenses/LICENSE-2.0)
