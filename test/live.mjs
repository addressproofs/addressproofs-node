// Live check against a running AddressProofs (hand-written; kept on regeneration).
//   ADDRESSPROOFS_API_KEY=ap_live_… ADDRESSPROOFS_BASE_URL=https://addressproofs.com/api/v1 node test/live.mjs
import { Configuration, VerificationsApi, CustomersApi, ResponseError } from "../dist/index.js";

const config = new Configuration({
  basePath: process.env.ADDRESSPROOFS_BASE_URL ?? "https://addressproofs.com/api/v1",
  accessToken: process.env.ADDRESSPROOFS_API_KEY,
});
const verifications = new VerificationsApi(config);
const customers = new CustomersApi(config);
const ref = `sdk-ts-${Date.now()}`;

const created = await verifications.createVerification({ createVerificationRequest: { customerRef: ref, chain: "bitcoin", statementNote: "SDK test" } });
console.log("created", created.status, created.url ? "with url" : "no url", created.createdAt instanceof Date);
const fetched = await verifications.getVerification({ id: created.id });
console.log("fetched", fetched.id === created.id, fetched.customerRef === ref);
const list = await verifications.listVerifications({ customerRef: ref, limit: 5 });
console.log("listed", list.data.length, list.hasMore);
const canceled = await verifications.cancelVerification({ id: created.id });
console.log("canceled", canceled.status);
try {
  await verifications.cancelVerification({ id: created.id });
} catch (e) {
  if (e instanceof ResponseError) console.log("second cancel", e.response.status, (await e.response.json()).error.type);
}
const closed = await customers.closeCustomer({ closeCustomerRequest: { customerRef: ref } });
console.log("closed", closed.customerRef === ref, closed.closedAt instanceof Date);
const reopened = await customers.reopenCustomer({ customerRefRequest: { customerRef: ref } });
console.log("reopened", reopened.reopened);
