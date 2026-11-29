export default async function DashboardLayout({
    children,
    analytics,
    notifications,
    activities
}: {
    children: React.ReactNode,
    analytics: React.ReactNode,
    notifications: React.ReactNode,
    activities: React.ReactNode,
}) {

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="mb-8 text-3xl font-bold">
        Admion Dashboard
      </h1>
      <div className="mb-6">
        {children}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {analytics}
        {notifications}
        {activities}
      </div>
    </div>
  );
}
