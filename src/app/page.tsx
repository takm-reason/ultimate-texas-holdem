export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-800 dark:text-white mb-8">
          Hello, World!
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Next.jsでHello Worldアプリケーションを作成しました！
        </p>
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg inline-block">
          <p className="font-semibold">
            🎉 Welcome to Next.js with TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </main>
  );
}
