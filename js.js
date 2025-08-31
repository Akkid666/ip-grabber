// Replace this with your actual webhook URL
const webhookUrl = 'https://your-webhook-url.com';

// Function to get public IP
async function getPublicIP() {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    console.error('Error fetching IP:', error);
    return null;
  }
}

// Function to send IP to webhook
async function sendIPToWebhook(ip) {
  if (!ip) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ip: ip })
    });
    console.log('IP sent to webhook');
  } catch (error) {
    console.error('Error sending IP to webhook:', error);
  }
}

// Main function
async function main() {
  const ip = await getPublicIP();
  await sendIPToWebhook(ip);
}

// Run the script
main();
