import { Environment, Network, RecordSource, Store, Observable } from 'relay-runtime';
import { createClient } from 'graphql-ws';

const HTTP_ENDPOINT = 'http://localhost:5001/graphql';
const WS_ENDPOINT = 'ws://localhost:5001/graphql';

const wsClient = createClient({
  url: WS_ENDPOINT,
});

function fetchQuery(params: any, variables: any) {
  const response = fetch(HTTP_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: params.text,
      variables,
    }),
  });

  return response.then(res => res.json());
}

function subscribeFunction(params: any, variables: any) {
  return Observable.create((sink: any) => {
    return wsClient.subscribe(
      {
        query: params.text!,
        variables,
      },
      {
        next: sink.next,
        error: sink.error,
        complete: sink.complete,
      }
    );
  });
}

const network = Network.create(fetchQuery, subscribeFunction);
const store = new Store(new RecordSource());

export const environment = new Environment({
  network,
  store,
});