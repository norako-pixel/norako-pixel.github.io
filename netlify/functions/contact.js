exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const data = JSON.parse(event.body);
  const webhookURL = process.env.DISCORD_WEBHOOK_URL;

  if (!webhookURL) {
    return { statusCode: 500, body: 'Webhook not configured' };
  }

  let fields = [
    { name: "Type", value: data.inquiryType || "-", inline: true },
    { name: "Contact", value: data.contact || "-", inline: true }
  ];

  if (data.inquiryType === 'collaboration') {
    fields.push({ name: "Paid", value: data.isPaid ? "✅ Yes" : "❌ No (Unpaid)", inline: true });
    if (data.isPaid) {
      fields.push({ name: "Budget", value: `${data.currency || 'USD'} ${data.budget || '-'}`, inline: true });
    } else {
      fields.push({ name: "Compensation", value: data.unpaidDetail || "-", inline: false });
    }
    fields.push({ name: "Details", value: data.detail?.slice(0, 1000) || "-", inline: false });
  } else if (data.inquiryType === 'commission') {
    const typeLabel = data.commissionType === 'other' ? `Other: ${data.commissionOtherType}` : data.commissionType;
    fields.push({ name: "Commission Type", value: typeLabel || "-", inline: true });
    fields.push({ name: "Animated", value: data.isAnimated ? "✅ Yes" : "❌ No", inline: true });
    fields.push({ name: "Budget", value: `${data.currency || 'USD'} ${data.budget || '-'}`, inline: true });
    fields.push({ name: "Details", value: data.detail?.slice(0, 1000) || "-", inline: false });
  } else if (data.inquiryType === 'other') {
    fields.push({ name: "Details", value: data.detail?.slice(0, 1000) || "-", inline: false });
  }

  try {
    await fetch(webhookURL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: "Portfolio Contact Form",
        embeds: [{
          title: "📩 New Inquiry",
          color: 15939033,
          fields: fields,
          timestamp: new Date().toISOString()
        }]
      })
    });

    return { statusCode: 200, body: JSON.stringify({ success: true }) };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Failed to send' }) };
  }
};
