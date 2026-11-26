// Utiliti funkcija za kompresiju slika na klijentu pre slanja / čuvanja
// Smanjuje sliku na max 1080px i konvertuje u WebP format radi uštede mesta i brzine
export async function compressImage(file, maxWidth = 1080, quality = 0.8) {
  return new Promise((resolve, reject) => {
    // Ako je već URL string (npr. demo slika), vrati odmah
    if (typeof file === 'string') {
      return resolve(file);
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Pretvori u webp Data URL
        const dataUrl = canvas.toDataURL('image/webp', quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

// Funkcija za automatsko spajanje Očekivano vs Stvarno u viralnu razglednicu sa watermarkom za TikTok/Story
export async function generateViralMemeCard(expectedSrc, realitySrc, title) {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    // Rezolucija optimalna za Instagram / TikTok Story (1080 x 1350 - 4:5 format)
    canvas.width = 1080;
    canvas.height = 1350;
    const ctx = canvas.getContext('2d');

    // Pozadina tamna
    ctx.fillStyle = '#0b0f19';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Zaglavlje
    ctx.fillStyle = '#ff3e3e';
    ctx.font = 'bold 44px sans-serif';
    ctx.fillText('KUPI PA PLAČI 😭', 50, 80);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '28px sans-serif';
    ctx.fillText('kupipaplaci.rs | najveći online promašaji', 50, 120);

    // Naslov predmeta
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 36px sans-serif';
    const displayTitle = title.length > 50 ? title.substring(0, 47) + '...' : title;
    ctx.fillText(displayTitle, 50, 180);

    const loadImg1 = new Promise((res) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = expectedSrc;
      img.onload = () => res(img);
      img.onerror = () => res(null);
    });

    const loadImg2 = new Promise((res) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = realitySrc;
      img.onload = () => res(img);
      img.onerror = () => res(null);
    });

    Promise.all([loadImg1, loadImg2]).then(([img1, img2]) => {
      const imgHeight = 480;
      const imgWidth = 980;

      // 1. Očekivano
      if (img1) {
        ctx.save();
        ctx.drawImage(img1, 50, 220, imgWidth, imgHeight);
        ctx.restore();
      }
      ctx.fillStyle = '#10b981';
      ctx.fillRect(60, 230, 320, 50);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('✨ OČEKIVANO SA NETA', 75, 265);

      // 2. Stvarno
      if (img2) {
        ctx.save();
        ctx.drawImage(img2, 50, 730, imgWidth, imgHeight);
        ctx.restore();
      }
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(60, 740, 320, 50);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText('😭 ŠTA JE STIGLO', 75, 775);

      // Footer sa pozivom na akciju
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 1240, 1080, 110);
      ctx.fillStyle = '#ffd026';
      ctx.font = 'bold 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Oslobodi se svojih gluposti na KupiPaPlaci.rs 🔄', 540, 1305);

      resolve(canvas.toDataURL('image/png'));
    });
  });
}
