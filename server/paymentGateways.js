import SSLCommerzPayment from 'sslcommerz-lts';
import BkashGateway from 'bkash-payment-gateway';

/**
 * Initialize an SSLCommerz payment session using the installed `sslcommerz-lts` SDK.
 * Requires SSLCOMMERZ_STORE_ID and SSLCOMMERZ_STORE_PASS in server environment variables.
 */
export async function initSslCommerzPayment({
  tranId,
  amount,
  customerName,
  customerEmail,
  customerPhone,
  address,
  city,
  postal,
  successUrl,
  failUrl,
  cancelUrl,
}) {
  const storeId = process.env.SSLCOMMERZ_STORE_ID || 'testbox';
  const storePass = process.env.SSLCOMMERZ_STORE_PASS || 'qwerty';
  const isLive = process.env.SSLCOMMERZ_IS_LIVE === 'true';

  const sslcz = new SSLCommerzPayment(storeId, storePass, isLive);
  const data = {
    total_amount: amount,
    currency: 'BDT',
    tran_id: tranId,
    success_url: successUrl,
    fail_url: failUrl,
    cancel_url: cancelUrl,
    ipn_url: cancelUrl,
    shipping_method: 'Courier',
    product_name: 'Qbits Computing Hardware',
    product_category: 'Electronics',
    product_profile: 'physical-goods',
    cus_name: customerName,
    cus_email: customerEmail,
    cus_add1: address,
    cus_city: city,
    cus_postcode: postal,
    cus_country: 'Bangladesh',
    cus_phone: customerPhone,
    ship_name: customerName,
    ship_add1: address,
    ship_city: city,
    ship_postcode: postal,
    ship_country: 'Bangladesh',
  };

  return sslcz.init(data);
}

/**
 * Create a bKash tokenized payment using the installed `bkash-payment-gateway` SDK.
 * Requires BKASH_BASE_URL, BKASH_USERNAME, BKASH_PASSWORD, BKASH_APP_KEY, BKASH_APP_SECRET.
 */
export async function createBkashPayment({ amount, orderId, callbackURL }) {
  const bkash = new BkashGateway({
    baseURL: process.env.BKASH_BASE_URL || 'https://tokenized.sandbox.bka.sh/v1.2.0-beta',
    username: process.env.BKASH_USERNAME || '',
    password: process.env.BKASH_PASSWORD || '',
    appKey: process.env.BKASH_APP_KEY || '',
    appSecret: process.env.BKASH_APP_SECRET || '',
  });

  return bkash.createPayment({
    amount: String(amount),
    currency: 'BDT',
    intent: 'sale',
    merchantInvoiceNumber: orderId,
    callbackURL,
  });
}
