import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { grant_type, scope, environment } = await req.json();

        const clientId = process.env.BELYFTED_CLIENT_ID;
        const clientSecret = process.env.BELYFTED_CLIENT_SECRET;

        if (!clientId || !clientSecret) {
            return new Response(
                JSON.stringify({ error: 'Server credentials not configured' }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const SANDBOX_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_SANDBOX_API_BASE;
        const PROD_API_BASE = process.env.NEXT_PUBLIC_BELYFTED_API_BASE;

        const apiBase = environment === 'production' ? PROD_API_BASE : SANDBOX_API_BASE;
        if (!apiBase) {
            return new Response(
                JSON.stringify({ error: 'API base URL not configured' }),
                { status: 500, headers: { 'Content-Type': 'application/json' } }
            );
        }

        const authUrl = `${apiBase}/oauth/token`;

        const resp = await fetch(authUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                client_id: clientId,
                client_secret: clientSecret,
                grant_type,
                scope,
            }),
        });

        const text = await resp.text();
        if (!resp.ok) {
            return new Response(text || 'Auth failed', {
                status: resp.status,
                headers: { 'Content-Type': 'application/json' },
            });
        }

        return new Response(text, {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        return new Response(JSON.stringify({ error: message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
