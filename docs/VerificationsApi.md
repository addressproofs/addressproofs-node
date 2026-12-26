# VerificationsApi

All URIs are relative to *https://addressproofs.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**cancelVerification**](VerificationsApi.md#cancelverification) | **POST** /verifications/{id}/cancel | Cancel a pending verification |
| [**checkVerificationCoverage**](VerificationsApi.md#checkverificationcoverage) | **GET** /verifications/{id}/covers | Check whether a verified proof covers an address |
| [**createVerification**](VerificationsApi.md#createverificationoperation) | **POST** /verifications | Create a verification |
| [**getVerification**](VerificationsApi.md#getverification) | **GET** /verifications/{id} | Get a verification |
| [**getVerificationEvidence**](VerificationsApi.md#getverificationevidence) | **GET** /verifications/{id}/evidence | Get the signed evidence bundle |
| [**getVerificationScreenshot**](VerificationsApi.md#getverificationscreenshot) | **GET** /verifications/{id}/screenshot | Download the customer\&#39;s screenshot |
| [**listVerifications**](VerificationsApi.md#listverifications) | **GET** /verifications | List verifications |
| [**reviewVerification**](VerificationsApi.md#reviewverification) | **POST** /verifications/{id}/review | Approve or reject a verification that needs review |



## cancelVerification

> Verification cancelVerification(id)

Cancel a pending verification

The link stops working. Only pending verifications can be canceled.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { CancelVerificationRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
  } satisfies CancelVerificationRequest;

  try {
    const data = await api.cancelVerification(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |

### Return type

[**Verification**](Verification.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **409** | The verification isn\&#39;t pending (conflict). |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## checkVerificationCoverage

> Coverage checkVerificationCoverage(id, address, maxIndex)

Check whether a verified proof covers an address

A whole-wallet (xpub) proof covers every receive and change address of the account up to &#x60;max_index&#x60;. Any other proof covers only its own address.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { CheckVerificationCoverageRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
    // string
    address: address_example,
    // number (optional)
    maxIndex: 56,
  } satisfies CheckVerificationCoverageRequest;

  try {
    const data = await api.checkVerificationCoverage(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |
| **address** | `string` |  | [Defaults to `undefined`] |
| **maxIndex** | `number` |  | [Optional] [Defaults to `1000`] |

### Return type

[**Coverage**](Coverage.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid request: a parameter is missing or wrong (see error.param). |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## createVerification

> Verification createVerification(createVerificationRequest)

Create a verification

Creates a single-use signing link for one customer. Uses one credit on trial plans.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { CreateVerificationOperationRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // CreateVerificationRequest
    createVerificationRequest: ...,
  } satisfies CreateVerificationOperationRequest;

  try {
    const data = await api.createVerification(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **createVerificationRequest** | [CreateVerificationRequest](CreateVerificationRequest.md) |  | |

### Return type

[**Verification**](Verification.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **201** | Created |  -  |
| **400** | Invalid request: a parameter is missing or wrong (see error.param). |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **402** | Free verifications are used up (credits_exhausted). |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getVerification

> Verification getVerification(id)

Get a verification

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { GetVerificationRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
  } satisfies GetVerificationRequest;

  try {
    const data = await api.getVerification(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |

### Return type

[**Verification**](Verification.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getVerificationEvidence

> EvidenceBundle getVerificationEvidence(id)

Get the signed evidence bundle

A JSON record of the check, signed with Ed25519. Verify it against the keys at &#x60;/.well-known/jwks.json&#x60; (see the evidence docs).

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { GetVerificationEvidenceRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
  } satisfies GetVerificationEvidenceRequest;

  try {
    const data = await api.getVerificationEvidence(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |

### Return type

[**EvidenceBundle**](EvidenceBundle.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## getVerificationScreenshot

> Blob getVerificationScreenshot(id)

Download the customer\&#39;s screenshot

For screenshot proofs only. The image as uploaded (JPEG, PNG or WebP); its SHA-256 is in the &#x60;X-Content-SHA256&#x60; header and in the evidence bundle.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { GetVerificationScreenshotRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
  } satisfies GetVerificationScreenshotRequest;

  try {
    const data = await api.getVerificationScreenshot(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |

### Return type

**Blob**

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `image/jpeg`, `image/png`, `image/webp`, `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | The image. |  * X-Content-SHA256 - Hex SHA-256 of the image. <br>  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## listVerifications

> VerificationList listVerifications(status, customerRef, limit, cursor)

List verifications

Newest first. Use &#x60;next_cursor&#x60; as &#x60;cursor&#x60; for the next page.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { ListVerificationsRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // VerificationStatus (optional)
    status: ...,
    // string (optional)
    customerRef: customerRef_example,
    // number (optional)
    limit: 56,
    // string (optional)
    cursor: cursor_example,
  } satisfies ListVerificationsRequest;

  try {
    const data = await api.listVerifications(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **status** | `VerificationStatus` |  | [Optional] [Defaults to `undefined`] [Enum: pending, awaiting_payment, verified, needs_review, failed, expired, canceled] |
| **customerRef** | `string` |  | [Optional] [Defaults to `undefined`] |
| **limit** | `number` |  | [Optional] [Defaults to `25`] |
| **cursor** | `string` |  | [Optional] [Defaults to `undefined`] |

### Return type

[**VerificationList**](VerificationList.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid request: a parameter is missing or wrong (see error.param). |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## reviewVerification

> Verification reviewVerification(id, reviewRequest)

Approve or reject a verification that needs review

For &#x60;needs_review&#x60; (and &#x60;awaiting_payment&#x60;) verifications: approving makes it &#x60;verified&#x60;, rejecting makes it &#x60;failed&#x60;. A rejection needs a note.

### Example

```ts
import {
  Configuration,
  VerificationsApi,
} from '@addressproofs/sdk';
import type { ReviewVerificationRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new VerificationsApi(config);

  const body = {
    // string | The verification id (ver_…).
    id: ver_3kQ9mT2xLp8VwR4nYc6b,
    // ReviewRequest
    reviewRequest: ...,
  } satisfies ReviewVerificationRequest;

  try {
    const data = await api.reviewVerification(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **id** | `string` | The verification id (ver_…). | [Defaults to `undefined`] |
| **reviewRequest** | [ReviewRequest](ReviewRequest.md) |  | |

### Return type

[**Verification**](Verification.md)

### Authorization

[bearerAuth](../README.md#bearerAuth)

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid request: a parameter is missing or wrong (see error.param). |  -  |
| **401** | Missing, malformed or revoked API key. |  -  |
| **403** | The organization is suspended (account_suspended), or the API key\&#39;s access level is too low for this call (insufficient_scope): read keys can only GET, and customer erase, close, reopen and restore need an admin key. |  -  |
| **404** | No such verification for this organization. |  -  |
| **409** | The verification can\&#39;t be reviewed in its current status (conflict). |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

