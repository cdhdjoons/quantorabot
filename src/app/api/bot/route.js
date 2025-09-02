require('dotenv').config();
const { Bot } = require("grammy");

// Telegram 봇 토큰
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 봇 초기화
await bot.init();

// /start 명령어 처리
bot.command("start", async (ctx) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🔘 Start Now", web_app: { url: "https://quantora-jet.vercel.app" } }],  // 게임 링크 수정
      // [{ text: "💬 Telegram", url: "https://t.me/tradonai" }],
      [{ text: "🧵 Twitter (X)", url: "https://x.com/drquantora" }],
      [{ text: "🌐 Website", url: "https://www.quantora.today" }],
      [{ text: "📄 Read Docs", url: "https://quantora.gitbook.io/quantora-docs/" }],
    ],
  };

  const message = `
🧠 Welcome to Quantora - Your AI-Powered Trading Intelligence.

You've just entered the future of strategic trading, where your Quantora AI Agent evolves with data, sharpens with missions, and strikes the market with scientific precision.

📌 Here's what you can do with this bot:

🧬 Create your personal Quantora Agent  
📊 Get real-time trading signals with AI confidence scores  
⚙️ Train with strategic modules: *Degen Hunter*, *Whale Radar*, *Scalper AI*  
🎮 Complete missions, unlock tools, and evolve your agent  
🏆 Climb the global leaderboard and earn $QTA rewards  
🔗 Connect your wallet and simulate trades across BSC  
🎨 Customize your agent's logic and visual avatar  
🧪 Access analytics designed by market scientists

🚀 This isn't just a bot.  
It's your AI co-pilot in trading — always learning, adapting, and optimizing.
  `;

  const pngUrl = 'https://quantorabot.vercel.app/quantorapic.png';  // public 폴더에 있는 이미지 파일 경로

  // ✅ GIF + 메시지 + 버튼을 한 번에 보냄
  await ctx.replyWithPhoto(pngUrl, {
    caption: message,
    reply_markup: keyboard,
    parse_mode: "Markdown",
  });
});

// ✅ Vercel 서버리스 API로 실행
export async function POST(req) {
  try {
    const body = await req.json();
    await bot.handleUpdate(body);
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Bot Error:", error);
    return new Response("Error", { status: 500 });
  }
}

