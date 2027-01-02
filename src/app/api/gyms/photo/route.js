import { NextResponse } from 'next/server';

const corsHeaders = (request) => {
  const allowedOrigins = [
    'https://www.6pack.co.nz',
    'https://6pack.co.nz',
    'http://localhost:3000',
  ];
  const origin = request.headers.get('origin');
  return {
    'Access-Control-Allow-Origin': allowedOrigins.includes(origin) ? origin : allowedOrigins[0],
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
};

export async function GET(request) {
  const headers = corsHeaders(request);
  const { searchParams } = new URL(request.url);
  const reference = searchParams.get('reference');
  const maxwidth = Math.min(Math.max(parseInt(searchParams.get('maxwidth'), 10) || 400, 50), 1600);

  if (!reference) {
    return NextResponse.json({ error: 'Photo reference is required' }, { status: 400, headers });
  }

  const key = process.env.GOOGLE_PLACES_API_KEY;
  if (!key) {
    return NextResponse.json({ error: 'Google Places API key not configured' }, { status: 500, headers });
  }

  try {
    const params = new URLSearchParams({ photo_reference: reference, maxwidth: String(maxwidth), key });
    // This URL contains the API key, so never send it to the browser. Google
    // answers with a redirect to a public image URL, which is safe to pass on.
    const response = await fetch(`https://maps.googleapis.com/maps/api/place/photo?${params}`, { redirect: 'manual' });
    const location = response.headers.get('location');

    if (!location || !new URL(location).hostname.endsWith('.googleusercontent.com')) {
      console.error('Unexpected Google photo response:', response.status);
      return NextResponse.json({ error: 'Photo not available' }, { status: 502, headers });
    }

    return NextResponse.redirect(location, { status: 302, headers });
  } catch (error) {
    console.error('Error in photo API:', error.name);
    return NextResponse.json({ error: 'Failed to fetch photo' }, { status: 500, headers });
  }
}

export async function OPTIONS(request) {
  return new Response(null, { status: 200, headers: corsHeaders(request) });
}
