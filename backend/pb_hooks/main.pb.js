// PocketBase hooks for the `users` collection (loaded from *.pb.js).
//
// - lastLogin is refreshed on every successful authentication.
// - Blocked accounts cannot authenticate or refresh their token.
// - Public registration can never set privileged fields (role, blocked, verified).
// - Non-superusers cannot escalate or unblock/self-verify their own record.
// - A non-empty `name` cannot be reassigned to another record on PATCH: the
//   conditional unique index only protects INSERT, not partial updates.
//
// NOTE: PocketBase JSVM hook handlers run in their own scope and cannot call
// function declarations defined at the top level of this file. All logic is
// inlined inside each hook.

onRecordAuthRequest((e) => {
    e.record.set("lastLogin", new Date().toISOString());
    e.app.save(e.record);
    e.next();
}, "users");

onRecordAuthWithPasswordRequest((e) => {
    if (e.record && e.record.getBool("blocked")) {
        throw new ForbiddenError("Account is blocked.");
    }
    e.next();
}, "users");

onRecordAuthRefreshRequest((e) => {
    if (e.record && e.record.getBool("blocked")) {
        throw new ForbiddenError("Account is blocked.");
    }
    e.next();
}, "users");

// Any account authenticating via OAuth2/OIDC is an admin (Authentik-gated).
onRecordAuthWithOAuth2Request((e) => {
    if (e.record) {
        if (e.record.getBool("blocked")) {
            throw new ForbiddenError("Account is blocked.");
        }
        e.record.set("role", "admin");
        e.app.save(e.record);
    }
    e.next();
}, "users");

onRecordCreateRequest((e) => {
    const request = e.requestInfo();
    if (!request.hasSuperuserAuth()) {
        e.record.set("role", "user");
        e.record.set("blocked", false);
        e.record.set("verified", false);
    }
    e.next();
}, "users");

// Public contact form: a client can never pre-mark its own message as read.
onRecordCreateRequest((e) => {
    if (!e.requestInfo().hasSuperuserAuth()) {
        e.record.set("read", false);
    }
    e.next();
}, "messages");

// Contact form delivery via Stalwart (configured as PocketBase SMTP).
// Runs after creation: storing the message must not fail if mail delivery fails.
onRecordAfterCreateSuccess((e) => {
    try {
        const profile = e.app.findRecordsByFilter("profile", "", "created", 1, 0)[0];
        const to = (profile && profile.getString("email")) || e.app.settings().meta.senderAddress;
        if (!to) {
            return;
        }
        const name = e.record.getString("name");
        const email = e.record.getString("email");
        const body = e.record.getString("message");
        const message = new MailerMessage({
            from: {
                address: e.app.settings().meta.senderAddress || "no-reply@localhost",
                name: e.app.settings().meta.senderName || "Portfolio",
            },
            to: [{ address: to }],
            replyTo: { address: email, name: name || email },
            subject: "[Portfolio] Nouveau message de " + (name || email),
            text:
                "Nouveau message reçu depuis le formulaire de contact.\n\n" +
                "Nom: " + name + "\n" +
                "Email: " + email + "\n\n" +
                "Message:\n" + body + "\n",
        });
        e.app.newMailClient().send(message);
    } catch (err) {
        e.app.logger().error("contact mail delivery failed", "error", String(err));
    }
    e.next();
}, "messages");

onRecordUpdateRequest((e) => {
    const request = e.requestInfo();
    const submittedName = request.data && String(request.data.name || "");

    if (submittedName) {
        const existing = e.app.findRecordsByFilter(
            "users",
            "name = {:name} && id != {:id}",
            "id",
            1,
            0,
            { name: submittedName, id: e.record.id || "" },
        )[0];
        if (existing) {
            throw new BadRequestError("Value must be unique.", {
                name: {
                    code: "validation_not_unique",
                    message: "Value must be unique.",
                },
            });
        }
    }

    if (!request.hasSuperuserAuth()) {
        const original = e.record.original();
        e.record.set("role", original.getString("role"));
        e.record.set("blocked", original.getBool("blocked"));
        e.record.set("verified", original.getBool("verified"));
    }
    e.next();
}, "users");
