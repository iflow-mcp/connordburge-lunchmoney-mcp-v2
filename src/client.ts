import { LunchMoneyClient } from "@lunch-money/lunch-money-js-v2";

const apiKey = process.env.LUNCHMONEY_API_TOKEN || "dummy_token_for_testing";

export const client = new LunchMoneyClient({ apiKey });