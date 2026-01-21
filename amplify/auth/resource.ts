import { defineAuth } from '@aws-amplify/backend';

/**
 * Define and configure your auth resource
 * @see https://docs.amplify.aws/gen2/build-a-backend/auth
 */
export const auth = defineAuth({
    loginWith: {
        email: true,
    },
    userAttributes: {
        "custom:total_score": {
            dataType: "Number",
            mutable: true,
        },
        // We can store unlocked philosophers as a JSON string or manage via DB
        "custom:mide_unlocked": {
            dataType: "String",
            mutable: true
        }
    }
});
