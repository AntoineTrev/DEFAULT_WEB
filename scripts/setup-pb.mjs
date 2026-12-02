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
            { name: "twitter", type: "url" },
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
            displayName: "Alex Martin",
            tagline: "Développeur web passionné par la création d'expériences simples, utiles et durables.",
            bio: "Je conçois des applications web modernes, accessibles et éco-responsables. J'aime transformer des besoins concrets en interfaces claires, avec une attention particulière portée à la performance et à l'expérience utilisateur.",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=380&h=380&fit=crop",
            email: "contact@monportfolio.dev",
            location: "France (télétravail)",
            availability: "Disponible pour de nouveaux projets",
            cvUrl: "",
            github: "",
            linkedin: "",
            twitter: "",
            yearsExperience: 6,
            projectsCount: 24,
        },
    ],
    technologies: [
        { name: "Vue.js", icon: "fa-brands fa-vuejs", sort: 1, visible: true },
        { name: "JavaScript", icon: "fa-brands fa-js", sort: 2, visible: true },
        { name: "TypeScript", icon: "fa-solid fa-code", sort: 3, visible: true },
        { name: "PrimeVue", icon: "fa-solid fa-layer-group", sort: 4, visible: true },
        { name: "Tailwind CSS", icon: "fa-solid fa-wind", sort: 5, visible: true },
        { name: "UI / UX", icon: "fa-solid fa-palette", sort: 6, visible: true },
    ],
    skills: [
        {
            title: "Frontend",
            icon: "fa-solid fa-code",
            badge: "Avancé",
            level: 90,
            bullets: [
                "Développement d'interfaces modernes et réactives",
                "Intégration de composants (PrimeVue)",
                "Expérience performante et accessible",
            ],
            sort: 1,
            visible: true,
        },
        {
            title: "Backend",
            icon: "fa-solid fa-server",
            badge: "Intermédiaire",
            level: 75,
            bullets: [
                "Conception d'API robustes et sécurisées",
                "Gestion des données et de la logique métier",
                "Intégration avec des services tiers",
            ],
            sort: 2,
            visible: true,
        },
        {
            title: "UI / UX",
            icon: "fa-solid fa-palette",
            badge: "Avancé",
            level: 85,
            bullets: [
                "Conception d'interfaces intuitives et épurées",
                "Parcours utilisateur centré sur le besoin",
                "Design cohérent, accessible et responsive",
            ],
            sort: 3,
            visible: true,
        },
        {
            title: "Outils",
            icon: "fa-solid fa-gear",
            badge: "Avancé",
            level: 80,
            bullets: [
                "Environnement de développement moderne",
                "Gestion de versions et collaboration (Git)",
                "Qualité, tests et déploiement continu",
            ],
            sort: 4,
            visible: true,
        },
    ],
    experiences: [
        {
            period: "2023 – Aujourd'hui",
            role: "Développeur web",
            company: "Indépendant",
            description: "Création d'applications web modernes et éco-responsables.",
            tags: ["Vue.js", "TypeScript"],
            sort: 1,
            visible: true,
        },
        {
            period: "2021 – 2023",
            role: "Développeur web",
            company: "GreenApps",
            description: "Développement d'applications liées à la nature et à l'environnement.",
            tags: ["Vue.js", "Tailwind CSS"],
            sort: 2,
            visible: true,
        },
        {
            period: "2019 – 2021",
            role: "Intégrateur web",
            company: "WebNature",
            description: "Intégration d'interfaces modernes et responsives.",
            tags: ["HTML", "CSS"],
            sort: 3,
            visible: true,
        },
    ],
    education: [
        {
            period: "2018 – 2020",
            school: "IUT Informatique – Lille",
            degree: "DUT Informatique (Bac +2)",
            description: "Bases du développement, bases de données, réseaux et gestion de projet.",
            sort: 1,
            visible: true,
        },
        {
            period: "2015 – 2018",
            school: "Lycée Jean Monnet",
            degree: "Baccalauréat Scientifique",
            description: "Bac S, spécialité informatique.",
            sort: 2,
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

async function main() {
    console.log(`PocketBase setup — ${PB_URL}`);
    const token = await getSuperToken();
    await configureUsers(token);
    await ensureCmsCollections(token);
    await seedCmsContent(token);
    await ensureAdminUser(token);
    console.log("✓ PocketBase setup complete");
}

main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
