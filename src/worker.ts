// ROOT API Route Handler
// When somebody hits the API the default fetch function is going to be called

import { DesignAgent } from "./agent";
import { routeAgentRequest } from "agents";

export { DesignAgent };

interface Env {
  DesignAgent: DurableObjectNamespace;
  OPENAI_API_KEY: string;
}

/*
The fetch function is part of the web worker spec for writing JavaScript in Edge environments. 
It gets executed whenever there's a request coming into your server. 
It handles both HTTP requests and WebSocket requests, making it the root API route handler for incoming traffic.
*/
export default {
  async fetch(request: Request, env: Env) {
    return (
      (await routeAgentRequest(request, env)) ||
      new Response("Not found", { status: 404 })
    );
  },
} satisfies ExportedHandler<Env>;
