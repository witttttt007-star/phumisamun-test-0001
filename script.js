// เมื่อคลิกที่รูป จะเปลี่ยนเป็นอีกภาพแบบสุ่ม (ตัวอย่างระบบ)
document.querySelectorAll('.card img').forEach((img) => {
  img.addEventListener('click', () => {
    img.style.opacity = 0.3;
    setTimeout(() => {
      img.src = 'superman-01.png'; // สามารถเปลี่ยนภาพอื่น เช่น superman-02.png ได้
      img.style.opacity = 1;
    }, 300);
  });
});
// 📡 ดึงราคาจาก OpenSea API แบบเรียลไทม์
async function fetchNFTPrices() {
  const nftCards = document.querySelectorAll('.card');
  
  // ใส่ Collection Slug ของวิทย์ (เช่น "phumisamun-herbal-nft")
  const collectionSlug = "phumisamun-herbal-nft";  

  try {
    const response = await fetch(`https://api.opensea.io/api/v2/collection/${collectionSlug}/nfts?limit=5`);
    const data = await response.json();

    // ถ้ามีข้อมูล NFT จริง
    if (data.nfts && data.nfts.length > 0) {
      data.nfts.forEach((nft, index) => {
        if (nftCards[index]) {
          const priceElement = nftCards[index].querySelector('.price');
          const linkElement = nftCards[index].querySelector('.btn');
          
          // อ่านข้อมูลราคา (ใน ETH)
          const ethPrice = nft.sell_orders?.[0]?.current_price / 1e18 || 0;
          const displayPrice = ethPrice ? ethPrice.toFixed(3) + " ETH" : "ยังไม่มีราคา";

          // อัปเดตราคาและลิงก์
          priceElement.textContent = `💰 ${displayPrice}`;
          linkElement.href = nft.opensea_url || linkElement.href;
        }
      });
    }
  } catch (error) {
    console.error("❌ โหลดราคาไม่ได้:", error);
  }
}

// 🔁 เรียกฟังก์ชันทุก 60 วินาที
fetchNFTPrices();
setInterval(fetchNFTPrices, 60000);

// 💫 เอฟเฟกต์เมื่อคลิกภาพ
document.querySelectorAll('.card img').forEach((img) => {
  img.addEventListener('click', () => {
    img.style.opacity = 0.3;
    setTimeout(() => {
      img.style.opacity = 1;
    }, 300);
  });