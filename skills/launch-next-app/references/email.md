# Transactional email and sign-in

## 7. Verify the sender

- Confirm the approved sending identity and region. Reuse the [Resend domain](https://resend.com/docs/dashboard/domains/introduction) when present. Add the displayed DKIM, SPF, return-path MX and other required records to the authoritative zone. Copy exact types, host labels, values and priorities. Check whether the provider appends the zone name.
- Preserve inbound mail and existing DMARC policy. Avoid duplicate SPF policies on a single hostname. Leave receiving and click tracking off for a new send-only authentication domain. Keep existing unrelated services intact.
- Compare the public records to the provider’s instructions. Request verification and wait for **Verified**. DNS acceptance, sender verification, SMTP submission and recipient delivery are separate checks.

## 8. Enable email sign-in

### Provider settings

1. Confirm the Supabase project and email sign-in policy. Set the [Site URL](https://supabase.com/docs/guides/auth/redirect-urls) to the working production origin. Allow exact approved local and staging destinations, including their scheme, port and callback path. Preserve other approved entries. Avoid broad preview wildcards. Never send a token to a parked hostname.
2. Use a [sending-only key](https://resend.com/docs/dashboard/api-keys/introduction) scoped to the verified domain. Transfer it to **Authentication → Emails → SMTP Settings**. Use the [Resend settings](https://resend.com/docs/send-with-supabase-smtp) below, confirm the sender name and address, save, then reload. Reuse working credentials. If a key is lost, plan rotation before replacing it.

| SMTP field | Value |
| --- | --- |
| Host and port | `smtp.resend.com` on `465` |
| Username | `resend` |
| Password | Restricted Resend key |
| From | Approved identity, e.g. `Example <signin@example.com>` |

3. When [template editing](https://supabase.com/docs/guides/auth/auth-email-templates) is locked on the built-in mail service, check custom SMTP first. Apply the [sample HTML](../assets/sign-in.html) to **Confirm sign up** and **Magic link or OTP**. Use a recognizable subject such as “Sign in to Example”. Save both. Reload each editor and check for `{{ .Token }}` and `{{ .ConfirmationURL }}`. A checked-in HTML file does not update the hosted templates.
4. Record current OTP length, expiry, resend interval and hourly limits. Keep codes as strings, including leading zeroes. Check the redirect and callback strategy for the app’s actual auth flow.

### App behavior

```mermaid
sequenceDiagram
    actor User
    participant App
    participant Auth as Supabase Auth
    participant Mail as Resend
    User->>App: Submit email
    App->>Auth: signInWithOtp with allowed redirect
    alt Request rejected
        Auth-->>App: Error or retry limit
        App-->>User: Keep address and show recovery
    else Request accepted
        Auth->>Mail: Submit code and link via SMTP
        Auth-->>App: Accepted
        App-->>User: Show code entry and link guidance
        Mail-->>User: Deliver one message
        alt Enter code in chosen browser
            User->>App: Enter code
            App->>Auth: verifyOtp with email and token
        else Use link once
            User->>Auth: Open confirmation link
            Auth-->>App: Redirect to approved callback
        end
        App->>Auth: Resolve session
        App-->>User: Show account or recovery
    end
```

For a browser-based Supabase client with an allowlisted root callback, the two calls below belong in **separate** form handlers. Use the actual callback route for a server-side code exchange.

```ts
// Request a message.
const request = await auth.signInWithOtp({
  email: email.trim(),
  options: { emailRedirectTo: new URL("/", window.location.origin).href },
});

// After the user submits the code.
const verification = await auth.verifyOtp({
  email: email.trim(),
  token: code.trim(),
  type: "email",
});
```

Handle each returned error before advancing the form. Keep the email form stable while sending. Disable repeat submission, retain the email on rejection and show code entry only after acceptance. Keep pending form state independent of session initialization. Test expired codes, slow requests, cleanup, reload, sign-out and browser back navigation. Confirm account data syncs across two authorized sessions.

### Verify delivery without consuming a login

- Test the [passwordless flow](https://supabase.com/docs/guides/auth/auth-email-passwordless) with local fixtures first. For a live test confirm the recipient and send count. A new request may invalidate the earlier link. Leave real codes and links unused unless completing sign-in is authorized.
- Compare sender, subject, delivery event and the presence of **both** a rendered numeric code and the intended link destination. Record only the outcome. A delivery event alone cannot prove login. Test each sign-in path with a separate fresh message when authorized.
- If an old message arrives, match the project, flow and event time. Check both saved templates and Auth reload logs. The upstream [template cache](https://github.com/supabase/auth/blob/master/internal/mailer/templatemailer/template.go) has a [configurable lifetime](https://github.com/supabase/auth/blob/master/internal/conf/configuration.go) with a published default of ten minutes. Hosted settings can differ. Allow for refresh and rate limits before an approved retry.
- If delivery fails, inspect Auth errors, Resend events, sender verification and key scope. For a wrong destination, check the requested redirect, allowlist and Site URL fallback. Preserve the last working configuration. Avoid disabling email confirmation to make a test pass.

Record results in the [launch record](../assets/launch-record.md).
