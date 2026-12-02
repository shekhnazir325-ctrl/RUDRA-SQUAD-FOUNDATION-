# Android मोबाइल से वेबसाइट GitHub पर डालने का आसान तरीका

### 1. ZIP खोलें
- ChatGPT में मिली ZIP फाइल डाउनलोड करें।
- मोबाइल के **Files / My Files** में Downloads खोलें।
- ZIP पर tap करके **Extract** करें।

### 2. GitHub repository बनाएं
- Chrome में https://github.com/new खोलें और login करें।
- Repository name: `rudra-squad-foundation`
- Free GitHub Pages के आसान setup के लिए Public चुनें।
- **Create repository** दबाएं।

### 3. वेबसाइट फाइलें upload करें
- Repository में **Add file → Upload files** चुनें।
- Extract किए folder से सभी website files चुनें।
- खासकर `index.html`, `supabase-config.js`, `supabase-schema.sql`, दोनों logo JPG, `.nojekyll` और `README.md` upload हों।
- **Commit changes** दबाएं।

### 4. GitHub Pages चालू करें
- Repository → **Settings → Pages** खोलें।
- Source/Build and deployment में **Deploy from a branch** चुनें।
- Branch `main`, folder `/(root)` चुनें और **Save** दबाएं।
- Publish होने के बाद GitHub Pages URL वहीं दिखाई देगा।

### 5. Supabase जोड़ना जरूरी है
- `supabase-config.js` में अपना Project URL और anon/public (publishable) key डालें।
- `supabase-schema.sql` को Supabase के SQL Editor में पूरा Run करें।
- Authentication → Users में admin user बनाएं और उसके UUID को `profiles` table में `role='admin'` के साथ जोड़ें। पूरा तरीका `README.md` में है।

**कभी भी password या service-role/secret key GitHub पर upload न करें।** अगर password पहले chat में भेजा था, तो नया password बनाएं।
