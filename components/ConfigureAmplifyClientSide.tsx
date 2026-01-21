'use client';

import { Amplify } from 'aws-amplify';
import outputs from '@/amplify_outputs.json';

Amplify.configure(outputs as any); // Type assertion to avoid strict type checking on placeholder

export default function ConfigureAmplifyClientSide() {
    return null;
}
