import { notFound } from "next/navigation"
import PublicProfile from "@/components/profile/public-profile"

// This would normally fetch from a database
// For now, we'll return a not found page
export default function UserProfilePage({ params }: { params: { username: string } }) {
  // In a real app, you would fetch the user data from a database
  // For this MVP, we'll show a message that this feature requires a backend
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <h1 className="text-4xl font-bold mb-4">Profile Not Found</h1>
        <p className="text-lg text-gray-400 mb-6">
          The profile <span className="text-purple-400 font-semibold">@{params.username}</span> doesn't exist or hasn't been published yet.
        </p>
        <p className="text-sm text-gray-500">
          Note: Public profile viewing requires a backend database. Use the dashboard preview to see your profile.
        </p>
      </div>
    </div>
  )
}

export function generateMetadata({ params }: { params: { username: string } }) {
  return {
    title: `@${params.username} | Link Stack`,
    description: `Check out @${params.username}'s links`,
  }
}
