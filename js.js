// Replace this with your actual webhook URL
const webhookUrl = 'https://discord.com/api/webhooks/1408802633694576713/rxNacHdKzcFjKgvgSocO6XjVc1-iX87J83ZvCFpJ2upgFEYhIx3rbvIK6b5YQryU6lTi';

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
