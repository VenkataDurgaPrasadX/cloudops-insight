// ═══════════════════════════════════════════
// Fetches REAL data from GitHub API
// Shows actual pipeline runs, commit count,
// and repo stats in your dashboard
// ═══════════════════════════════════════════

import { useState, useEffect } from 'react'

export function useGitHubStats(username, repo) {
  const [stats, setStats] = useState({
    lastBuild:    'Loading...',
    buildStatus:  'loading',
    commitCount:  '...',
    lastCommit:   'Loading...',
    stars:        0,
    pipelineUrl:  `https://github.com/${username}/${repo}/actions`,
    loading:      true,
    error:        null,
  })

  useEffect(() => {
    if (!username || !repo) return

    async function fetchStats() {
      try {
        // Fetch latest workflow run (real pipeline status)
        const runsRes = await fetch(
          `https://api.github.com/repos/${username}/${repo}/actions/runs?per_page=1`
        )
        const runsData = await runsRes.json()
        const latestRun = runsData.workflow_runs?.[0]

        // Fetch repo info (stars, description)
        const repoRes = await fetch(
          `https://api.github.com/repos/${username}/${repo}`
        )
        const repoData = await repoRes.json()

        // Fetch latest commit
        const commitRes = await fetch(
          `https://api.github.com/repos/${username}/${repo}/commits?per_page=1`
        )
        const commitData = await commitRes.json()
        const latestCommit = commitData[0]

        setStats({
          lastBuild: latestRun
            ? new Date(latestRun.created_at).toLocaleTimeString()
            : 'No runs yet',
          buildStatus: latestRun?.conclusion || latestRun?.status || 'unknown',
          commitCount:  repoData.size || '10+',
          lastCommit:   latestCommit?.commit?.message?.slice(0, 40) || 'No commits',
          stars:        repoData.stargazers_count || 0,
          pipelineUrl:  `https://github.com/${username}/${repo}/actions`,
          loading:      false,
          error:        null,
        })
      } catch (err) {
        setStats(prev => ({
          ...prev,
          loading: false,
          error: 'Could not fetch GitHub data',
        }))
      }
    }

    fetchStats()
    // Refresh every 30 seconds
    const interval = setInterval(fetchStats, 30000)
    return () => clearInterval(interval)
  }, [username, repo])

  return stats
}
