import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const cookieStore = cookies();
    const supabase = createRouteHandlerClient({ cookies: () => cookieStore });

    // Exchange code for session
    await supabase.auth.exchangeCodeForSession(code);

    // Get user data
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (user && !userError) {
      // Check if user exists in our users table
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('id', user.id)
        .single();

      if (!existingUser) {
        // Create user profile in our database
        await supabase.from('users').insert({
          id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || user.user_metadata?.name || '',
          avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture || null,
          subscription_tier: 'free',
          ai_generations_used: 0,
          ai_generations_limit: 30,
          projects_count: 0,
          onboarding_completed: false,
        });

        // Create free subscription record
        await supabase.from('subscriptions').insert({
          user_id: user.id,
          plan: 'free',
          status: 'active',
        });
      }
    }
  }

  // Redirect to dashboard
  return NextResponse.redirect(new URL('/dashboard', requestUrl.origin));
}