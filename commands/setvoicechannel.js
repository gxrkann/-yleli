const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("set-voice-channel")
    .setDescription("Bot için ses kanalı ID'sini ayarlar")
    .addStringOption((option) =>
      option
        .setName("channel-id")
        .setDescription("Ayarlanacak ses kanalının ID'si")
        .setRequired(true)
    ),
  async execute(interaction) {
    const channelId = interaction.options.getString("channel-id");

    // Kanalı kontrol et
    const channel = await interaction.client.channels.fetch(channelId);
    if (!channel || channel.type !== 2) {
      return interaction.reply({ content: "❌ Geçerli bir ses kanalı ID'si değil.", ephemeral: true });
    }

    // Config'e kaydet
    config.VOICE_CHANNEL_ID = channelId;

    await interaction.reply({ content: `✅ Ses kanalı ID'si başarıyla ayarlandı: ${channel.name}`, ephemeral: true });
    console.log(`Ses kanalı ID'si ayarlandı: ${channelId} (${channel.name})`);
  },
};