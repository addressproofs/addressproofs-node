# CustomersApi

All URIs are relative to *https://addressproofs.com/api/v1*

| Method | HTTP request | Description |
|------------- | ------------- | -------------|
| [**closeCustomer**](CustomersApi.md#closecustomeroperation) | **POST** /customers/close | Record that a customer relationship ended |
| [**eraseCustomer**](CustomersApi.md#erasecustomer) | **POST** /customers/erase | Erase a customer\&#39;s records |
| [**reopenCustomer**](CustomersApi.md#reopencustomer) | **POST** /customers/reopen | Undo a customer closure |
| [**restoreCustomer**](CustomersApi.md#restorecustomer) | **POST** /customers/restore | Restore an erased customer\&#39;s records |



## closeCustomer

> CustomerClosure closeCustomer(closeCustomerRequest)

Record that a customer relationship ended

Starts the retention period for organizations whose rule counts from the end of the relationship.

### Example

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

### Parameters


| Name | Type | Description  | Notes |
|------------- | ------------- | ------------- | -------------|
| **closeCustomerRequest** | [CloseCustomerRequest](CloseCustomerRequest.md) |  | |

### Return type

[**CustomerClosure**](CustomerClosure.md)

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
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## eraseCustomer

> CustomerErased eraseCustomer(customerRefRequest)

Erase a customer\&#39;s records

Hides every verification for the customer now and deletes them for good after &#x60;purged_after_days&#x60;; restore undoes it until then. Refused while the organization has a retention hold.

### Example

```ts
import {
  Configuration,
  CustomersApi,
} from '@addressproofs/sdk';
import type { EraseCustomerRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CustomersApi(config);

  const body = {
    // CustomerRefRequest
    customerRefRequest: ...,
  } satisfies EraseCustomerRequest;

  try {
    const data = await api.eraseCustomer(body);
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
| **customerRefRequest** | [CustomerRefRequest](CustomerRefRequest.md) |  | |

### Return type

[**CustomerErased**](CustomerErased.md)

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
| **409** | The organization has a retention hold (conflict). |  -  |
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## reopenCustomer

> CustomerReopened reopenCustomer(customerRefRequest)

Undo a customer closure

### Example

```ts
import {
  Configuration,
  CustomersApi,
} from '@addressproofs/sdk';
import type { ReopenCustomerRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CustomersApi(config);

  const body = {
    // CustomerRefRequest
    customerRefRequest: ...,
  } satisfies ReopenCustomerRequest;

  try {
    const data = await api.reopenCustomer(body);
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
| **customerRefRequest** | [CustomerRefRequest](CustomerRefRequest.md) |  | |

### Return type

[**CustomerReopened**](CustomerReopened.md)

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
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)


## restoreCustomer

> CustomerRestored restoreCustomer(customerRefRequest)

Restore an erased customer\&#39;s records

Within the purge window after an erase.

### Example

```ts
import {
  Configuration,
  CustomersApi,
} from '@addressproofs/sdk';
import type { RestoreCustomerRequest } from '@addressproofs/sdk';

async function example() {
  console.log("🚀 Testing @addressproofs/sdk SDK...");
  const config = new Configuration({ 
    // Configure HTTP bearer authorization: bearerAuth
    accessToken: "YOUR BEARER TOKEN",
  });
  const api = new CustomersApi(config);

  const body = {
    // CustomerRefRequest
    customerRefRequest: ...,
  } satisfies RestoreCustomerRequest;

  try {
    const data = await api.restoreCustomer(body);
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
| **customerRefRequest** | [CustomerRefRequest](CustomerRefRequest.md) |  | |

### Return type

[**CustomerRestored**](CustomerRestored.md)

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
| **429** | Too many requests (rate_limited). Retry after a minute. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#api-endpoints) [[Back to Model list]](../README.md#models) [[Back to README]](../README.md)

