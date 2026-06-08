import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  contact: router({
    generateDraft: publicProcedure
      .input(
        z.object({
          purpose: z.enum(['collaboration', 'hiring', 'freelance', 'general']),
          name: z.string().min(1),
          message: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const purposeDescriptions = {
          collaboration: 'a collaboration opportunity',
          hiring: 'a hiring opportunity',
          freelance: 'a freelance project',
          general: 'a general inquiry',
        };

        const prompt = `You are helping generate professional contact messages. Create two versions of a message:

1. An email message
2. A WhatsApp message

Context:
- Sender's name: ${input.name}
- Purpose: ${purposeDescriptions[input.purpose]}
- Additional details: ${input.message || 'None provided'}

Generate professional, concise, and personalized messages that:
- Are context-aware and tailored to the purpose
- Sound natural and friendly but professional
- Are appropriate for the contact channel (email vs WhatsApp)
- Include a clear call-to-action

Format your response as JSON with this structure:
{
  "email": "<email message here>",
  "whatsapp": "<whatsapp message here>"
}

Make sure the messages are different in tone - email should be more formal, WhatsApp can be slightly more casual but still professional.`;

        try {
          const response = await invokeLLM({
            messages: [
              {
                role: 'system' as const,
                content: 'You are a professional communication assistant. Generate context-aware messages for different contact channels.',
              },
              {
                role: 'user' as const,
                content: prompt,
              },
            ],
            response_format: {
              type: 'json_schema',
              json_schema: {
                name: 'contact_messages',
                strict: true,
                schema: {
                  type: 'object',
                  properties: {
                    email: { type: 'string', description: 'Professional email message' },
                    whatsapp: { type: 'string', description: 'WhatsApp message' },
                  },
                  required: ['email', 'whatsapp'],
                  additionalProperties: false,
                },
              },
            },
          });

          const content = response.choices[0]?.message.content;
          if (!content || typeof content !== 'string') {
            throw new Error('No response from LLM');
          }

          const parsed = JSON.parse(content);
          return {
            email: parsed.email,
            whatsapp: parsed.whatsapp,
          };
        } catch (error) {
          console.error('Error generating draft:', error);
          // Fallback messages if LLM fails
          return {
            email: `Hi,\n\nMy name is ${input.name}. I'm reaching out regarding ${purposeDescriptions[input.purpose]}. ${input.message ? `\n\n${input.message}` : ''}\n\nI'd love to discuss this further with you.\n\nBest regards,\n${input.name}`,
            whatsapp: `Hi! I'm ${input.name}. I'm interested in ${purposeDescriptions[input.purpose]}. ${input.message ? `\n${input.message}` : ''}\n\nWould love to chat about this!`,
          };
        }
      }),
  }),
});

export type AppRouter = typeof appRouter;
