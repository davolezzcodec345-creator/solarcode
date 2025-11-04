import { createServerClient } from '@/lib/supabase/client';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const supabase = createServerClient();

  // Get authenticated user
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect('/auth/signup');
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single();

  // Fetch user's projects
  const { data: projects } = await supabase
    .from('projects')
    .select('id, name, deployment_status, updated_at')
    .eq('owner_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(5);

  // Calculate usage percentage
  const usagePercentage = profile
    ? (profile.ai_generations_used / profile.ai_generations_limit) * 100
    : 0;

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">
            Welcome back, {profile?.full_name || 'Developer'}
          </h1>
          <p className="text-gray-400">
            Let's build something amazing today
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* AI Usage Card */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">AI Generations</h3>
            <div className="flex items-end justify-between mb-4">
              <span className="text-3xl font-bold">
                {profile?.ai_generations_used || 0}
              </span>
              <span className="text-gray-500">
                / {profile?.ai_generations_limit || 30}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-zinc-800 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all"
                style={{ width: `${Math.min(usagePercentage, 100)}%` }}
              />
            </div>

            {usagePercentage > 80 && (
              <p className="text-yellow-500 text-sm mt-2">
                ⚠️ Running low on generations
              </p>
            )}
          </div>

          {/* Projects Card */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Projects</h3>
            <span className="text-3xl font-bold">
              {profile?.projects_count || 0}
            </span>
            <p className="text-gray-500 text-sm mt-2">
              {profile?.subscription_tier === 'free' ? '2 max' : 'Unlimited'}
            </p>
          </div>

          {/* Subscription Card */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
            <h3 className="text-gray-400 text-sm mb-2">Plan</h3>
            <span className="text-3xl font-bold capitalize">
              {profile?.subscription_tier || 'Free'}
            </span>
            {profile?.subscription_tier === 'free' && (
              <a
                href="/pricing"
                className="text-blue-400 text-sm mt-2 inline-block hover:underline"
              >
                Upgrade →
              </a>
            )}
          </div>
        </div>

        {/* Recent Projects */}
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Recent Projects</h2>
            <a
              href="/dashboard/projects/new"
              className="px-4 py-2 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl text-sm font-semibold hover:scale-105 transition"
            >
              + New Project
            </a>
          </div>

          {projects && projects.length > 0 ? (
            <div className="space-y-4">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href={`/dashboard/projects/${project.id}`}
                  className="block p-4 bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{project.name}</h3>
                      <p className="text-sm text-gray-400">
                        Updated {new Date(project.updated_at).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full ${
                      project.deployment_status === 'live'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {project.deployment_status}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 mb-4">No projects yet</p>
              <a
                href="/dashboard/projects/new"
                className="text-blue-400 hover:underline"
              >
                Create your first project →
              </a>
            </div>
          )}
        </div>

        {/* Onboarding Banner (if not completed) */}
        {!profile?.onboarding_completed && (
          <div className="mt-8 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  🎉 Welcome to KiloCode!
                </h3>
                <p className="text-gray-400 mb-4">
                  Let's get you started with a quick tour of your workspace
                </p>
                <a
                  href="/dashboard/onboarding"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-xl font-semibold hover:scale-105 transition"
                >
                  Start Tutorial (2 mins)
                </a>
              </div>
              <button
                className="text-gray-500 hover:text-white"
                onClick={() => {
                  // API call to mark onboarding as completed
                }}
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}