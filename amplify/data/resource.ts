import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

/*
 * Define your data schema
 * @see https://docs.amplify.aws/gen2/build-a-backend/data/define-data
 */
const schema = a.schema({
    ChatSession: a
        .model({
            topic: a.string(),
            philosopherId: a.string().required(),
            messages: a.json(), // Array of message objects
            scoreEarned: a.integer().default(0),
            // Owner authorization sets up a per-user data model
        })
        .authorization((allow) => [allow.owner()]),

    User: a.model({
        profileId: a.id().required(),
        totalScore: a.integer().default(0),
        ranking: a.integer(),
        unlockedPhilosophers: a.string().array(),
    })
        .authorization((allow) => [allow.owner()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
    schema,
    authorizationModes: {
        defaultAuthorizationMode: 'userPool',
    },
});
