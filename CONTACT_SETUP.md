# Contact form setup

The contact form submits to the Next.js route at `/api/contact`. The route validates the request on the server and forwards the following JSON fields to the configured endpoint: `name`, `email`, `topic`, and `message`.

## Connect a provider

1. Configure an HTTPS endpoint in your email or form provider, or deploy a small server-side handler that submits to that provider.
2. In the Vercel project settings, set the server-only environment variable `MONIDEY_CONTACT_ENDPOINT` to that endpoint. Do not prefix it with `NEXT_PUBLIC_` or put provider credentials in client-side code.
3. Ensure the endpoint accepts a `POST` request with a JSON body containing `name`, `email`, `topic`, and `message`. Return a successful `2xx` response only when the message has actually been accepted for delivery.
4. Test the form using a real permitted submission. Without a configured endpoint, the site intentionally returns a clear unavailable message instead of claiming that a message was sent.

In production, the endpoint must use HTTPS. Keep provider credentials in the endpoint's server-side environment, configure suitable abuse protection and retention for the provider, and publish only an owner-reviewed privacy notice before accepting real submissions.
