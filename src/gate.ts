import { GateApiV4Auth, ApiClient, SpotApi } from 'gate-api';

const client = new ApiClient();

// client.setApiKeySecret();

const spotApi = new SpotApi(client);

spotApi.createOrder();
