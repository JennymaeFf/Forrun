import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl bg-white px-16 py-24 dark:bg-black">
        
        {/* Restaurant Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-black dark:text-zinc-50">
            J’Bistro Restaurant
          </h1>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
            Fresh • Affordable • Delicious
          </p>
        </div>

        {/* Menu Section */}
        <div className="space-y-10">
          
          {/* Burgers */}
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
              🍔 Burgers
            </h2>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-400">
              <li className="flex justify-between">
                <span>Classic Burger</span>
                <span>₱99</span>
              </li>
              <li className="flex justify-between">
                <span>Cheese Burger</span>
                <span>₱119</span>
              </li>
              <li className="flex justify-between">
                <span>Double Patty Burger</span>
                <span>₱149</span>
              </li>
            </ul>
          </div>

          {/* Snacks */}
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
              🍟 Snacks
            </h2>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-400">
              <li className="flex justify-between">
                <span>French Fries</span>
                <span>₱59</span>
              </li>
              <li className="flex justify-between">
                <span>Siomai (4 pcs)</span>
                <span>₱49</span>
              </li>
            </ul>
          </div>

          {/* Desserts */}
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
              🍨 Desserts
            </h2>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-400">
              <li className="flex justify-between">
                <span>Ice Cream</span>
                <span>₱39</span>
              </li>
              <li className="flex justify-between">
                <span>Halo-Halo</span>
                <span>₱79</span>
              </li>
            </ul>
          </div>

          {/* Drinks */}
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-black dark:text-zinc-50">
              🥤 Drinks
            </h2>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-400">
              <li className="flex justify-between">
                <span>Softdrinks</span>
                <span>₱25</span>
              </li>
              <li className="flex justify-between">
                <span>Milkshake</span>
                <span>₱69</span>
              </li>
              <li className="flex justify-between">
                <span>Soda Float</span>
                <span>₱49</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-zinc-500 dark:text-zinc-400">
          © 2026 J’Bistro Restaurant
        </div>

      </main>
    </div>
  );
}