// Crypto Scanner - Fixed Version

const proxyUrl = "https://corsproxy.io/?";
const binanceUrl = "https://api.binance.com/api/v3/ticker/24hr";

let intervalId;

// Ambil data Top 50 USDT by Volume
async function getTop50() {
  try {
    const res = await fetch(proxyUrl + binanceUrl);
    const data = await res.json();

    // filter USDT pairs & sort by volume
    let usdtPairs = data.filter(c => c.symbol.endsWith("USDT"));
    usdtPairs.sort((a, b) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume));
    usdtPairs = usdtPairs.slice(0, 50);

    const table = document.getElementById("top50");
    table.innerHTML = "";

    usdtPairs.forEach((coin, i) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${i + 1}</td>
        <td>${coin.symbol}</td>
        <td>${parseFloat(coin.lastPrice).toFixed(4)}</td>
        <td>${parseFloat(coin.priceChangePercent).toFixed(2)}%</td>
        <td><a href="https://www.tradingview.com/chart/?symbol=BINANCE:${coin.symbol}" target="_blank">Detail</a></td>
      `;
      table.appendChild(row);
    });
  } catch (err) {
    console.error("Gagal memuat data:", err);
    document.getElementById("top50").innerHTML = "<tr><td colspan='5'>Gagal memuat data</td></tr>";
  }
}

// Mulai auto refresh
function startScan(refreshMinutes = 5) {
  getTop50();
  intervalId = setInterval(getTop50, refreshMinutes * 60 * 1000);
}

// Stop auto refresh
function stopScan() {
  clearInterval(intervalId);
}
