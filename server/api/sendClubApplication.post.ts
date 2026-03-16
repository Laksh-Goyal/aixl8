export default defineEventHandler(async (event) => {
  const form = await readBody(event);

  const text = [
    "📋 <b>New request from enlightenedminds.io [Limitless Club]</b>",
    "",
    `👤 Name: ${form.firstName ?? "—"} ${form.lastName ?? "—"}`,
    `📧 Email: ${form.email ?? "—"}`,
    `📱 Phone: ${form.phone ?? "—"}`,
    "",
    `🏢 Occupation: ${form.occupation ?? "—"}`,
    `🏬 Organization: ${form.organization ?? "—"}`,
    `💼 Financial Background: ${form.financialBackground ?? "—"}`,
    `🔗 LinkedIn: ${form.linkedin ?? "—"}`,
    "",
    `❓ Reason for Joining: ${form.reason ?? "—"}`,
    `📣 Source: ${form.source ?? "—"}`,
    `🎯 Desired Benefits: ${form.radio ?? "—"}`,
    "",
    `👥 Professional References: ${form.professionalReference ?? "—"}`,
    `📝 Additional Info: ${form.additionalInfo ?? "—"}`,
  ].join("\n");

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
  } catch (err: any) {
    const details = await err.response?.text?.();
    console.error("Telegram error:", details);
    throw createError({
      statusCode: 500,
      statusMessage: "Telegram send failed",
      data: details,
    });
  }
});
