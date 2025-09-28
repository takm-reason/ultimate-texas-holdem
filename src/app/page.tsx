import Card from '../components/Card';
import Chips from '../components/Chips';

export default function Home() {
  return (
    <main className="min-h-screen bg-green-800 p-8">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Ultimate Texas Hold&apos;em
          </h1>
        </div>

        {/* チップ表示エリア */}
        <div className="flex justify-center mb-12">
          <Chips amount={5000} />
        </div>

        {/* カード表示エリア */}
        <div className="bg-green-700 rounded-xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            プレイヤーの手札
          </h2>

          {/* サンプルカード */}
          <div className="flex justify-center gap-4 mb-8">
            <Card suit="hearts" value="A" />
            <Card suit="spades" value="K" />
            <Card suit="diamonds" value="Q" />
            <Card suit="clubs" value="J" />
            <Card isBack={true} />
          </div>

          {/* カードの種類デモ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <h3 className="text-white font-semibold mb-2">ハート</h3>
              <div className="flex justify-center gap-2">
                <Card suit="hearts" value="A" />
                <Card suit="hearts" value="10" />
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-white font-semibold mb-2">ダイヤ</h3>
              <div className="flex justify-center gap-2">
                <Card suit="diamonds" value="K" />
                <Card suit="diamonds" value="9" />
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-white font-semibold mb-2">クラブ</h3>
              <div className="flex justify-center gap-2">
                <Card suit="clubs" value="Q" />
                <Card suit="clubs" value="8" />
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-white font-semibold mb-2">スペード</h3>
              <div className="flex justify-center gap-2">
                <Card suit="spades" value="J" />
                <Card suit="spades" value="7" />
              </div>
            </div>
          </div>
        </div>

        {/* ゲームコントロール */}
        <div className="text-center mt-8">
          <div className="flex justify-center gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              新しいゲーム
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              カードを配る
            </button>
            <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              ベット
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
