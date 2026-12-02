const { SlashCommandBuilder } = require("@discordjs/builders");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("join-voice")
    .setDescription("Bot ses kanalına bağlanır")
    .addStringOption((option) =>
      option
        .setName("channel-id")
        .setDescription("Bağlanılacak ses kanalının ID'si")
        .setRequired(false)
    ),
  async execute(interaction) {
    const channelId = interaction.options.getString("channel-id") || config.VOICE_CHANNEL_ID;

    if (!channelId) {
      return interaction.reply({ content: "⚠ Lütfen bir ses kanalı ID'si girin ya da önce `/set-voice-channel` komutunu kullanın.", ephemeral: true });
    }

    // Bot ses kanalına bağlan
    const channel = await interaction.client.channels.fetch(channelId);
    if (!channel || channel.type !== 2) {
      return interaction.reply({ content: "❌ Geçerli bir ses kanalı bulunamadı.", ephemeral: true });
    }

    try {
      const connection = await channel.join();
      config.VOICE_CHANNEL_ID = channelId; // ID'yi config'e kaydet

      await interaction.reply({ content: `✅ **${channel.name}** kanalına başarıyla bağlandık!`, ephemeral: true });
      console.log(`Bot ses kanalına bağlandı: ${channel.name}`);
    } catch (err) {
      console.error("Ses kanalına bağlanırken hata:", err);
      await interaction.reply({ content: "❌ Ses kanalına bağlanırken bir hata oluştu.", ephemeral: true });
    }
  },
};