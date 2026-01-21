import { NextRequest, NextResponse } from 'next/server';
import { invokeBedrock } from '@/lib/bedrock';
import { getSystemPrompt } from '@/lib/prompts';
import { generateClient } from 'aws-amplify/data';
import type { Schema } from '@/amplify/data/resource';
// import { Amplify } from 'aws-amplify';
// import outputs from '@/amplify_outputs.json';

// Amplify.configure(outputs); 
// Note: In Next.js App Router API routes, Amplify might need to be configured if not already global.
// However, generateClient uses the singleton configuration.
// For local dev with dummy outputs, this DB part will fail, so we'll wrap it.

const client = generateClient<Schema>();

export async function POST(req: NextRequest) {
    try {
        const { messages, philosopherId, userId } = await req.json();

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json({ error: 'Invalid messages' }, { status: 400 });
        }

        const lastUserMessage = messages[messages.length - 1];

        // 1. Calculate Score (Gamification)
        // Rule: +10 points for > 10 words
        const wordCount = lastUserMessage.content.trim().split(/\s+/).length;
        const scoreDelta = wordCount > 10 ? 10 : 0;

        // 2. AI Generation
        const systemPrompt = getSystemPrompt(philosopherId);
        const aiResponseContent = await invokeBedrock(messages, philosopherId, systemPrompt);

        // 3. Save to DB (Fire and forget, or await)
        // We wrap in try-catch to allow the app to work without full AWS backend connectivity in dev
        try {
            /* 
            await client.models.ChatSession.create({
              philosopherId,
              messages: JSON.stringify([...messages, { role: 'assistant', content: aiResponseContent }]),
              scoreEarned: scoreDelta, // This would ideally update a running total or be a session aggregate
              // userId would be handled by auth/owner 
            });
            
            if (userId && scoreDelta > 0) {
              // Update user score logic would go here, possibly requiring a separate transaction or Lambda
            }
            */
            console.log("DB Update mocked");
        } catch (dbError) {
            console.warn("Failed to save to DynamoDB:", dbError);
        }

        return NextResponse.json({
            role: 'assistant',
            content: aiResponseContent,
            scoreEarned: scoreDelta
        });

    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
