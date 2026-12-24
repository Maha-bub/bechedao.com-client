import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import type { BetterAuthPlugin } from "better-auth/types";
import { MongoClient, ObjectId } from "mongodb";

const client = new MongoClient(process.env.MONGODB_CLIENT_URI as string);
const db = client.db("bechedaoDB");

// Sign-up passwords must be 6+ chars with one uppercase and one lowercase
// letter. Length alone is also enforced by minPasswordLength below.
const PASSWORD_OK = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

// Server-side password rule, checked before the sign-up endpoint runs.
const passwordPolicy: BetterAuthPlugin = {
  id: "password-policy",
  hooks: {
    before: [
      {
        matcher: (ctx) => ctx.path === "/sign-up/email",
        handler: createAuthMiddleware(async (ctx) => {
          const password = ctx.body?.password;
          if (typeof password === "string" && !PASSWORD_OK.test(password)) {
            throw new APIError("BAD_REQUEST", {
              message:
                "Password must be at least 6 characters with one uppercase and one lowercase letter.",
            });
          }
        }),
      },
    ],
  },
};

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_BASE_URL,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  user: {
    modelName: "users",
    deleteUser: {
      enabled: true,
    },
    additionalFields: {
      role: {
        type: "string",
        required: false,
        input: true,
        defaultValue: "user",
      },
      sellerStatus: { type: "string", required: false, input: false },
      premiumStatus: { type: "string", required: false, input: false, defaultValue: "inactive" },
      phone: { type: "string", required: false, input: true },
      address: { type: "string", required: false, input: true },
      businessName: { type: "string", required: false, input: true },
      businessDescription: { type: "string", required: false, input: true },
      isBanned: {
        type: "boolean",
        required: false,
        input: false,
        defaultValue: false,
      },
      wishlist: {
        type: "string[]",
        required: false,
        input: false,
        defaultValue: [],
      },
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
  databaseHooks: {
    user: {
      create: {
        // Public sign-up can never create an admin (or any unknown role).
        before: async (user) => {
          const data = { ...user };
          if (data.role !== "user" && data.role !== "seller") {
            data.role = "user";
          }
          // Seller registration starts pending until an admin approves it.
          if (data.role === "seller") {
            data.sellerStatus = "pending";
          }
          return { data };
        },
        // One approval flow: every seller gets an application document.
        after: async (user) => {
          if (user.role !== "seller") return;
          await db.collection("sellerApplications").insertOne({
            userId: user.id,
            status: "pending",
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        },
      },
      update: {
        // Users can never change their own role or other protected fields.
        // The hook result is MERGED into the update, so deleting keys is not
        // enough — returning false blocks the whole database write instead.
        // (Admin changes to these fields must be written directly to the
        // database, which bypasses these hooks.)
        before: async (update) => {
          const protectedFields = [
            "role",
            "sellerStatus",
            "premiumStatus",
            "isBanned",
            "wishlist",
          ];
          if (protectedFields.some((field) => field in update)) {
            return false;
          }
        },
      },
    },
    session: {
      create: {
        // Banned users cannot create a session. Note: sign-up creates the
        // user and the session inside one database transaction, so a brand
        // new user is not visible to this query yet — "not found" therefore
        // only means "just created", never "banned", and we let it through.
        before: async (session) => {
          if (!ObjectId.isValid(session.userId)) return false;
          const user = await db
            .collection("users")
            .findOne({ _id: new ObjectId(session.userId) });
          if (user && user.isBanned) return false;
        },
      },
    },
  },
  plugins: [
    // Issues JWTs (payload: id + role only). Issuer/audience default to
    // baseURL above; the JWKS endpoint is served at /api/auth/jwks.
    jwt({
      jwt: {
        definePayload: ({ user }) => ({ id: user.id, role: user.role }),
      },
    }),
    passwordPolicy,
  ],
});
