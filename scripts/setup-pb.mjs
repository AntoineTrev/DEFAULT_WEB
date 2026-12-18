/**
 * Idempotent PocketBase setup for DEFAULT_WEB: fields, index, identity,
 * collection rules, CMS collections, initial content and the app admin user.
 *
 * `backend/pb_migrations/` is intentionally gitignored (PocketBase also writes
 * setup-probe migrations there), so this script is the versioned source of
 * truth for the schema: a fresh clone must be able to bootstrap every
 * collection from it alone.
 *
 * Env: PB_URL (default http://localhost:${BACKEND_PORT:-8090}),
 *      BACKEND_ADMIN_EMAIL / BACKEND_ADMIN_PASSWORD (PocketBase superuser),
 *      ADMIN_NAME / ADMIN_EMAIL / ADMIN_PASSWORD (app admin user, dev defaults).
 */
const PB_URL = (
    process.env.PB_URL ?? `http://localhost:${process.env.BACKEND_PORT || "8090"}`
).replace(/\/+$/, "");
const BACKEND_ADMIN_EMAIL = process.env.BACKEND_ADMIN_EMAIL ?? "";
const BACKEND_ADMIN_PASSWORD = process.env.BACKEND_ADMIN_PASSWORD ?? "";
const ADMIN_NAME = process.env.ADMIN_NAME ?? "admin";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@default-web.local";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "dev-admin-1234";
const USERS = "users";

const OIDC_ENABLED = process.env.OIDC_ENABLED === "true";
const OIDC_NAME = process.env.OIDC_NAME || "oidc";
const OIDC_DISPLAY_NAME = process.env.OIDC_DISPLAY_NAME || "OIDC";
const OIDC_CLIENT_ID = process.env.OIDC_CLIENT_ID || "";
const OIDC_CLIENT_SECRET = process.env.OIDC_CLIENT_SECRET || "";
const OIDC_AUTH_URL = process.env.OIDC_AUTH_URL || "";
const OIDC_TOKEN_URL = process.env.OIDC_TOKEN_URL || "";
const OIDC_USERINFO_URL = process.env.OIDC_USERINFO_URL || "";

// Content collections are publicly readable and writable by app admins only.
// Messages are the opposite: anyone may submit the contact form, but only
// admins may read, update or delete submissions.
const ADMIN_RULE = '@request.auth.role = "admin"';
const PUBLIC_READ = { listRule: "", viewRule: "" };
const ADMIN_WRITE = { createRule: ADMIN_RULE, updateRule: ADMIN_RULE, deleteRule: ADMIN_RULE };
// PocketBase does not add `created`/`updated` to collections created through
// the REST API (unlike the admin UI). Without them, `sort=created` fails and
// the CMS queries break, so every collection declares them explicitly.
const SYSTEM_FIELDS = [
    { name: "created", type: "autodate", system: true, onCreate: true },
    { name: "updated", type: "autodate", system: true, onCreate: true, onUpdate: true },
];
const CMS_COLLECTIONS = [
    {
        name: "profile",
        ...PUBLIC_READ,
        ...ADMIN_WRITE,
        fields: [
            { name: "greeting", type: "text", max: 120 },
            { name: "displayName", type: "text", required: true, max: 120 },
            { name: "tagline", type: "text", max: 300 },
            { name: "bio", type: "text", max: 2000 },
            {
                name: "photo",
                type: "file",
                maxSelect: 1,
                maxSize: 5242880,
                mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/gif"],
                thumbs: ["190x190", "380x380"],
            },
            { name: "photoUrl", type: "url" },
            { name: "email", type: "email" },
            { name: "location", type: "text", max: 160 },
            { name: "availability", type: "text", max: 160 },
            { name: "cvUrl", type: "url" },
            { name: "github", type: "url" },
            { name: "linkedin", type: "url" },
            { name: "instagram", type: "url" },
            { name: "yearsExperience", type: "number", min: 0, max: 100, onlyInt: true },
            { name: "projectsCount", type: "number", min: 0, max: 100000, onlyInt: true },
        ],
    },
    {
        name: "technologies",
        ...PUBLIC_READ,
        ...ADMIN_WRITE,
        fields: [
            { name: "name", type: "text", required: true, max: 80 },
            { name: "icon", type: "text", max: 120 },
            { name: "sort", type: "number", min: 0, onlyInt: true },
            { name: "visible", type: "bool" },
        ],
    },
    {
        name: "skills",
        ...PUBLIC_READ,
        ...ADMIN_WRITE,
        fields: [
            { name: "title", type: "text", required: true, max: 120 },
            { name: "icon", type: "text", max: 120 },
            { name: "badge", type: "text", max: 60 },
            { name: "level", type: "number", required: true, min: 0, max: 100, onlyInt: true },
            { name: "bullets", type: "json" },
            { name: "sort", type: "number", min: 0, onlyInt: true },
            { name: "visible", type: "bool" },
        ],
    },
    {
        name: "experiences",
        ...PUBLIC_READ,
        ...ADMIN_WRITE,
        fields: [
            { name: "period", type: "text", required: true, max: 80 },
            { name: "role", type: "text", required: true, max: 120 },
            { name: "company", type: "text", required: true, max: 120 },
            { name: "description", type: "text", max: 1000 },
            { name: "tags", type: "json" },
            { name: "sort", type: "number", min: 0, onlyInt: true },
            { name: "visible", type: "bool" },
        ],
    },
    {
        name: "education",
        ...PUBLIC_READ,
        ...ADMIN_WRITE,
        fields: [
            { name: "period", type: "text", required: true, max: 80 },
            { name: "school", type: "text", required: true, max: 160 },
            { name: "degree", type: "text", required: true, max: 160 },
            { name: "description", type: "text", max: 1000 },
            { name: "sort", type: "number", min: 0, onlyInt: true },
            { name: "visible", type: "bool" },
        ],
    },
    {
        name: "messages",
        listRule: ADMIN_RULE,
        viewRule: ADMIN_RULE,
        createRule: "",
        updateRule: ADMIN_RULE,
        deleteRule: ADMIN_RULE,
        fields: [
            { name: "name", type: "text", required: true, max: 120 },
            { name: "email", type: "email", required: true },
            { name: "message", type: "text", required: true, max: 5000 },
            { name: "read", type: "bool" },
        ],
    },
];

// Seeded once, only when the target collection is still empty. This mirrors a
// fresh install without ever duplicating rows on later runs.
const CMS_SEED = {
    profile: [
        {
            greeting: "Bonjour, je suis",
            displayName: "Antoine Trevel",
            tagline:
                "Développeur web motivé, curieux et orienté back-end / API. J'aime apprendre de nouvelles façons de faire et transformer les besoins concrets en solutions fiables.",
            bio: "Développeur web avec une expérience en alternance chez Cloud Temple et SRA Ouest, et un parcours en conception d'applications, d'API et d'interfaces web. Habitué au travail en autonomie comme en équipe, je m'appuie sur la veille technologique pour rester à jour sur les bonnes pratiques.",
            photoUrl: "https://antoinetrevel.fr/photo_antoine.jpeg",
            email: "trevel.antoine@gmail.com",
            location: "Caen, France",
            availability: "Actuellement developpeur web fullstack",
            cvUrl: "",
            github: "https://github.com/AntoineTrev",
            linkedin: "https://www.linkedin.com/in/atrevel/",
            instagram: "https://www.instagram.com/antoine.tre_",
            yearsExperience: 6,
            projectsCount: 10,
        },
    ],
    technologies: [
        { name: "Python / Django", icon: "fa-brands fa-python", sort: 1, visible: true },
        { name: "API REST", icon: "fa-solid fa-plug", sort: 2, visible: true },
        { name: "Vue.js / TypeScript", icon: "fa-brands fa-vuejs", sort: 3, visible: true },
        { name: "Docker / Ansible", icon: "fa-brands fa-docker", sort: 4, visible: true },
        { name: "MySQL / SQL", icon: "fa-solid fa-database", sort: 5, visible: true },
    ],
    skills: [
        {
            title: "Back-end & API",
            icon: "fa-solid fa-server",
            badge: "Principal",
            level: 85,
            bullets: [
                "Conception et développement d'API avec Django",
                "Modélisation et gestion de bases de données (MySQL / SQL)",
                "Intégration de services et logique métier",
            ],
            sort: 1,
            visible: true,
        },
        {
            title: "Front-end",
            icon: "fa-solid fa-code",
            badge: "Solide",
            level: 75,
            bullets: [
                "Développement d'interfaces web avec Vue.js",
                "Intégration HTML/CSS/JavaScript et jQuery",
                "Souci d'une expérience utilisateur claire et efficace",
            ],
            sort: 2,
            visible: true,
        },
        {
            title: "DevOps & outils",
            icon: "fa-solid fa-screwdriver-wrench",
            badge: "Opérationnel",
            level: 70,
            bullets: [
                "Conteneurisation avec Docker",
                "Tests d'API avec Postman",
                "Gestion de versions et travail en équipe (Git)",
            ],
            sort: 3,
            visible: true,
        },
        {
            title: "Qualités professionnelles",
            icon: "fa-solid fa-user-check",
            badge: "Au quotidien",
            level: 90,
            bullets: [
                "Curieux, autonome et force de proposition",
                "Adaptable, avec un bon esprit d'équipe",
                "Veille technologique et apprentissage continu",
            ],
            sort: 4,
            visible: true,
        },
    ],
    experiences: [
        {
            period: "Nov. 2020 - Aujourd'hui",
            role: "Développeur Web FullStack (CDI)",
            company: "Datexim — Caen",
            description:
                "Développement d'applications medicales et maintien des produits de Datexim. Avec en stack technique pour le front-end du Vue.js, et pour le backend du Django. Utilisation de Gitlab, Jira et Confluence au quotidien",
            tags: ["Django", "Docker", "Vue.js"],
            sort: 1,
            visible: true,
        },
        {
            period: "Sept. 2019 – Nov. 2020",
            role: "Développeur (alternance)",
            company: "Cloud Temple — Caen",
            description:
                "Développement d'une application tiers conteneurisée (Docker) avec gestion d'API (Django + Postman), base de données MySQL et IHM front-end Vue.js, en autonomie avec la méthode Agile/Scrum.",
            tags: ["Django", "Docker", "Vue.js", "MySQL", "Agile/Scrum"],
            sort: 2,
            visible: true,
        },
        {
            period: "Sept. 2017 – Juin 2019",
            role: "Consultant / Développeur (alternance)",
            company: "SRA Ouest — Rennes",
            description: "Consultant et développeur sur l'ERP Sage X3 avec le langage L4G.",
            tags: ["Sage X3", "L4G", "ERP"],
            sort: 3,
            visible: true,
        },
        {
            period: "Sept. 2016 – Nov. 2016",
            role: "Développeur back-end (stage)",
            company: "Net Conception — Caen",
            description: "Développement back-end en PHP et utilisation de jQuery.",
            tags: ["PHP", "jQuery"],
            sort: 4,
            visible: true,
        },
    ],
    education: [
        {
            period: "Sept. 2019 – Nov. 2020",
            school: "CESI — École supérieure de l'alternance, Rouen",
            degree: "Master 2 MSI — Manager des Systèmes d'Information",
            description: "Management des systèmes d'information, pilotage de projets et expertise technique en alternance.",
            sort: 1,
            visible: true,
        },
        {
            period: "Sept. 2017 – Juin 2019",
            school: "ENI — École Informatique, Rennes",
            degree: "Master 1 CDI — Concepteur Développeur Informatique",
            description: "Conception et développement d'applications en alternance.",
            sort: 2,
            visible: true,
        },
        {
            period: "Sept. 2015 – Juin 2017",
            school: "Institut Lemonnier, Caen",
            degree: "BTS SNIR — Systèmes Numériques, Informatique et Réseaux",
            description: "Informatique, réseaux et systèmes embarqués.",
            sort: 3,
            visible: true,
        },
        {
            period: "Sept. 2012 – Juin 2013",
            school: "Institut Lemonnier, Caen",
            degree: "Bac SSI — Scientifique option Sciences de l'Ingénieur",
            description: "Baccalauréat scientifique, option sciences de l'ingénieur avec option ISN.",
            sort: 4,
            visible: true,
        },
    ],
};

if (!BACKEND_ADMIN_EMAIL || !BACKEND_ADMIN_PASSWORD) {
    console.error("BACKEND_ADMIN_EMAIL and BACKEND_ADMIN_PASSWORD are required.");
    process.exit(1);
}

async function api(path, { method = "GET", token, body } = {}) {
    const headers = { "Content-Type": "application/json" };
    if (token) {
        headers.Authorization = token;
    }
    const response = await fetch(`${PB_URL}${path}`, {
        method,
        headers,
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok) {
        // Never include the response body: it may echo submitted credentials.
        const error = new Error(`${method} ${path.split("?")[0]} failed (${response.status})`);
        error.status = response.status;
        throw error;
    }
    return response.status === 204 ? null : response.json();
}

async function getSuperToken() {
    const data = await api("/api/collections/_superusers/auth-with-password", {
        method: "POST",
        body: { identity: BACKEND_ADMIN_EMAIL, password: BACKEND_ADMIN_PASSWORD },
    });
    if (!data?.token) {
        throw new Error("Superuser authentication failed.");
    }
    return data.token;
}

async function patchUsers(token, body) {
    await api(`/api/collections/${USERS}`, { method: "PATCH", token, body });
}

async function configureUsers(token) {
    console.log(`  configuring "${USERS}" collection`);
    let collection = await api(`/api/collections/${USERS}`, { token });
    let fields = Array.isArray(collection.fields) ? [...collection.fields] : [];
    let indexes = Array.isArray(collection.indexes) ? [...collection.indexes] : [];

    // PocketBase rejects adding several new fields in a single PATCH.
    for (const field of [
        {
            name: "role",
            type: "text",
            extra: {
                autogeneratePattern: "",
                help: "",
                hidden: false,
                max: 0,
                min: 0,
                pattern: "",
                presentable: false,
                primaryKey: false,
                required: false,
                system: false,
            },
        },
        {
            name: "blocked",
            type: "bool",
            extra: { help: "", hidden: false, presentable: false, required: false, system: false },
        },
        {
            name: "lastLogin",
            type: "date",
            extra: { help: "", hidden: false, presentable: false, required: false, system: false },
        },
    ]) {
        if (fields.some((item) => item.name === field.name)) {
            console.log(`  = field "${field.name}" already present`);
            continue;
        }
        fields = [...fields, { name: field.name, type: field.type, ...field.extra }];
        await patchUsers(token, { fields });
        console.log(`  + added field "${field.name}"`);
    }

    // SQLite string literals must use double quotes in a PocketBase index expression.
    const nameIndex = `CREATE UNIQUE INDEX \`idx_name__pb_${USERS}\` ON \`${USERS}\` (\`name\`) WHERE \`name\` != ""`;
    if (!indexes.includes(nameIndex)) {
        indexes = [...indexes, nameIndex];
        await patchUsers(token, { indexes });
        console.log('  + added UNIQUE index on "name"');
    } else {
        console.log('  = UNIQUE index on "name" already present');
    }

    const passwordAuth = { ...(collection.passwordAuth ?? {}) };
    const identityFields = Array.isArray(passwordAuth.identityFields) ? passwordAuth.identityFields : [];
    if (!identityFields.includes("name")) {
        await patchUsers(token, {
            passwordAuth: { ...passwordAuth, enabled: true, identityFields: [...new Set([...identityFields, "name"])] },
        });
        console.log('  + added "name" to passwordAuth identity fields');
    } else {
        console.log('  = "name" already a passwordAuth identity');
    }

    const ownRecord = "id = @request.auth.id";
    if (
        collection.listRule !== ownRecord ||
        collection.viewRule !== ownRecord ||
        collection.updateRule !== ownRecord ||
        collection.createRule !== "" ||
        collection.deleteRule !== null
    ) {
        await patchUsers(token, {
            listRule: ownRecord,
            viewRule: ownRecord,
            createRule: "",
            updateRule: ownRecord,
            deleteRule: null,
        });
        console.log("  + aligned collection rules (own record only, registration open)");
    }

    console.log(`  ✓ collection "${USERS}" configured`);
}

async function findCollection(token, name) {
    try {
        return await api(`/api/collections/${name}`, { token });
    } catch (error) {
        if (error?.status === 404) {
            return null;
        }
        throw error;
    }
}

async function ensureCollection(token, definition) {
    const { fields: contentFields, ...rules } = definition;
    const fields = [...contentFields, ...SYSTEM_FIELDS];
    const collection = await findCollection(token, definition.name);

    if (!collection) {
        await api("/api/collections", {
            method: "POST",
            token,
            body: { type: "base", ...rules, fields },
        });
        console.log(`  + created collection "${definition.name}"`);
        return;
    }

    const rulePatch = {};
    for (const [key, value] of Object.entries(rules)) {
        if (collection[key] !== value) {
            rulePatch[key] = value;
        }
    }
    if (Object.keys(rulePatch).length > 0) {
        await api(`/api/collections/${definition.name}`, { method: "PATCH", token, body: rulePatch });
        console.log(`  + aligned rules for "${definition.name}"`);
    } else {
        console.log(`  = collection "${definition.name}" already present`);
    }

    // PocketBase rejects adding several new fields in a single PATCH, and each
    // PATCH replaces the whole field list: keep the accumulated list locally.
    let currentFields = Array.isArray(collection.fields) ? [...collection.fields] : [];
    for (const field of fields) {
        if (currentFields.some((item) => item.name === field.name)) {
            continue;
        }
        currentFields = [...currentFields, field];
        await api(`/api/collections/${definition.name}`, {
            method: "PATCH",
            token,
            body: { fields: currentFields },
        });
        console.log(`  + added field "${definition.name}.${field.name}"`);
    }
}

async function ensureCmsCollections(token) {
    console.log("  ensuring CMS collections");
    for (const definition of CMS_COLLECTIONS) {
        await ensureCollection(token, definition);
    }
}

async function seedCmsContent(token) {
    console.log("  seeding initial CMS content");
    for (const [name, records] of Object.entries(CMS_SEED)) {
        const list = await api(`/api/collections/${name}/records?perPage=1&skipTotal=1`, { token });
        if (Array.isArray(list?.items) && list.items.length > 0) {
            console.log(`  = "${name}" already has content`);
            continue;
        }
        for (const record of records) {
            await api(`/api/collections/${name}/records`, { method: "POST", token, body: record });
        }
        console.log(`  + seeded "${name}" (${records.length})`);
    }
}

async function ensureAdminUser(token) {
    console.log("  ensuring app admin user");
    const escaped = ADMIN_EMAIL.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const filter = `email="${escaped}"`;
    const list = await api(
        `/api/collections/${USERS}/records?filter=${encodeURIComponent(filter)}&perPage=1`,
        { token },
    );
    const existing = Array.isArray(list?.items) ? list.items[0] : null;

    if (existing) {
        if (existing.role === "admin") {
            console.log("  = app admin user already present");
            return;
        }
        await api(`/api/collections/${USERS}/records/${encodeURIComponent(existing.id)}`, {
            method: "PATCH",
            token,
            body: { role: "admin" },
        });
        console.log("  + admin role updated");
        return;
    }

    // Authenticated as superuser: the create hook keeps `role` from the
    // payload only for superusers.
    await api(`/api/collections/${USERS}/records`, {
        method: "POST",
        token,
        body: {
            name: ADMIN_NAME,
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            passwordConfirm: ADMIN_PASSWORD,
            role: "admin",
        },
    });
    console.log("  + app admin user created");
}

function desiredOAuth2Config() {
    if (!OIDC_ENABLED) {
        return { enabled: false, mappedFields: {}, providers: [] };
    }
    const required = [OIDC_CLIENT_ID, OIDC_CLIENT_SECRET, OIDC_AUTH_URL, OIDC_TOKEN_URL, OIDC_USERINFO_URL];
    if (required.some((v) => !v)) {
        throw new Error("OIDC is enabled but OIDC_* env vars are incomplete.");
    }
    return {
        enabled: true,
        mappedFields: {
            id: "",
            name: "name",
            username: "",
            email: "email",
            avatarURL: "",
        },
        providers: [
            {
                name: OIDC_NAME,
                displayName: OIDC_DISPLAY_NAME,
                clientId: OIDC_CLIENT_ID,
                clientSecret: OIDC_CLIENT_SECRET,
                authURL: OIDC_AUTH_URL,
                tokenURL: OIDC_TOKEN_URL,
                userInfoURL: OIDC_USERINFO_URL,
                pkce: true,
            },
        ],
    };
}

async function configureOAuth2(token) {
    console.log("  configuring OAuth2/OIDC");
    const collection = await api(`/api/collections/${USERS}`, { token });
    const desired = desiredOAuth2Config();

    // Preserve any unrelated mapped fields already set.
    const current = collection.oauth2 ?? {};
    const next = {
        ...current,
        ...desired,
        mappedFields: { ...(current.mappedFields ?? {}), ...(desired.mappedFields ?? {}) },
    };

    const changed = JSON.stringify(current) !== JSON.stringify(next);
    if (changed) {
        await api(`/api/collections/${USERS}`, { method: "PATCH", token, body: { oauth2: next } });
        console.log(`  + OAuth2 ${OIDC_ENABLED ? `enabled (${OIDC_NAME})` : "disabled"}`);
    } else {
        console.log(`  = OAuth2 already ${OIDC_ENABLED ? `enabled (${OIDC_NAME})` : "disabled"}`);
    }
}

async function main() {
    console.log(`PocketBase setup — ${PB_URL}`);
    const token = await getSuperToken();
    await configureUsers(token);
    await configureOAuth2(token);
    await ensureCmsCollections(token);
    await seedCmsContent(token);
    await ensureAdminUser(token);
    console.log("✓ PocketBase setup complete");
}

main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
