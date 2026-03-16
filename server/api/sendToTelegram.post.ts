export default defineEventHandler(async (event) => {
  const form = await readBody(event);

  // 2. Собираем сообщение
  const text = [
    "📝 <b>New request from enlightenedminds.io</b>",
    ``,
    `Name: ${form.name ?? "—"}`, // ✅ тут
    `Email: ${form.email ?? "—"}`,
    `Phone: ${form.phone ?? "—"}`,
    `Category: ${form.category ?? "—"}`,
    `Message: ${form.message ?? "—"}`,
  ].join("\n");

  // 3. Отправка в Telegram
  try {
    await $fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        body: {
          chat_id: process.env.TELEGRAM_CHAT_ID,
          text,
          parse_mode: "HTML",
        },
      }
    );

    return { ok: true };
  } catch (err) {
    console.error("Telegram error:", err);
    throw createError({
      statusCode: 500,
      statusMessage: "Telegram send failed",
    });
  }
});
