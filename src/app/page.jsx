export default function RecruitProATSWebsite() {
  const stats = [
    { title: 'Open Jobs', value: '24', growth: '+12% this month' },
    { title: 'Candidates', value: '1,248', growth: '+18% this month' },
    { title: 'Interviews', value: '86', growth: '+7% this week' },
    { title: 'Offers Released', value: '19', growth: '+4 this week' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800">
          <h1 className="text-5xl font-bold text-blue-500">
            Verve Advisory Private Limited
          </h1>

          <p className="text-slate-400 mt-4 text-lg">
            Corporate Hiring & Recruitment Platform
          </p>

          <div className="mt-8 bg-slate-950 border border-slate-700 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-blue-400">
              Login Credentials
            </h2>

            <div className="mt-5 space-y-3">
              <p>
                <span className="text-slate-400">Email:</span>{' '}
                admin@verveadvisory.com
              </p>

              <p>
                <span className="text-slate-400">Password:</span>{' '}
                Verve@123
              </p>
            </div>

            <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl font-semibold">
              Login to Dashboard
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
          {stats.map((item) => (
            <div
              key={item.title}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >
              <p className="text-slate-400">{item.title}</p>
              <h3 className="text-4xl font-bold mt-3">{item.value}</h3>
              <p className="text-emerald-400 mt-2">{item.growth}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
