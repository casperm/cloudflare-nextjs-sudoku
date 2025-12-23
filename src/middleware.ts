import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    // Get the host header from the request
    const host = request.headers.get('host');

    // If no host header is present, block the request
    if (!host) {
        return new NextResponse('Access denied - No host header', {
            status: 403,
            headers: {
                'Content-Type': 'text/plain',
            },
        });
    }

    // Allow requests only from sudoku.casper.me.uk
    // Also allow localhost for development and Cloudflare Workers URLs
    const allowedDomains = [
        'sudoku.hello.com',
    ];

    // Check for exact domain matches
    const isExactMatch = allowedDomains.includes(host);

    // Allow localhost variants for development
    const isLocalhost = host === 'localhost' ||
        host.startsWith('localhost:') ||
        host.startsWith('127.0.0.1');

    // Allow any .workers.dev subdomain for testing (Cloudflare Workers)
    // const isWorkersDev = host.includes('.workers.dev');

    // Allow the request if it matches any of our criteria
    const shouldAllow = isExactMatch || isLocalhost;

    if (!shouldAllow) {
        // Return 403 Forbidden for unauthorized domains
        return new NextResponse('Access denied - Unauthorized domain', {
            status: 403,
            headers: {
                'Content-Type': 'text/plain',
            },
        });
    }

    // Continue with the request for authorized domains
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        '/((?!api|_next/static|_next/image|favicon.ico).*)',
    ],
};
