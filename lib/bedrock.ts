import { BedrockRuntimeClient, InvokeModelCommand } from "@aws-sdk/client-bedrock-runtime";

const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION || "us-east-1" });

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export async function invokeBedrock(
    messages: ChatMessage[],
    philosopherId: string,
    systemPrompt: string
) {
    // Simplistic mapping for now. In production, use Converse API or handle history properly.
    // Using Claude 3 Sonnet model ID as example
    const modelId = "anthropic.claude-3-sonnet-20240229-v1:0";

    // Format messages for Claude
    const prompt = `System: ${systemPrompt}\n\n` +
        messages.map(m => `${m.role === 'user' ? 'Human' : 'Assistant'}: ${m.content}`).join("\n") +
        "\n\nAssistant:";

    const payload = {
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 1000,
        messages: messages, // Bedrock Converse API format if using that, but strictly speaking InvokeModel expects model-specific JSON
        system: systemPrompt // For Claude 3
    };

    // Actually, for Claude 3 via InvokeModel, the body format is specific.
    // Let's use the standard "messages" API format for Claude 3 if supported, or text completion.
    // Claude 3 Messages API body:
    const body = JSON.stringify({
        anthropic_version: "bedrock-2023-05-31",
        max_tokens: 500,
        system: systemPrompt,
        messages: messages.map(m => ({
            role: m.role,
            content: m.content
        }))
    });

    try {
        const command = new InvokeModelCommand({
            modelId,
            body,
            contentType: "application/json",
            accept: "application/json",
        });

        const response = await client.send(command);
        const validResponse = new TextDecoder().decode(response.body);
        const json = JSON.parse(validResponse);

        return json.content[0].text;
    } catch (error) {
        console.error("Bedrock Error:", error);
        // Mock response for dev when no credentials
        return `[Mock Response] I am ${philosopherId}. I cannot think yet because AWS credentials are missing. But tell me, what is credentials?`;
    }
}
