# 🌈 PRISMATIQ IMPACT AWARDS 2025 — WEBSITE

A complete, professional, end-to-end HTML website for the Prismatiq Impact Awards.

## ✨ What's Included

This is a **fully functional, production-ready website** with:

- ✅ **5 Complete Pages** (Home/Thank You, About, Timeline, Recognition, Connect)
- ✅ **Responsive Design** (works beautifully on desktop, tablet, and mobile)
- ✅ **Brand-Aligned Colors** (dark backgrounds, gold accents, prism gradients)
- ✅ **Smooth Animations** (scroll effects, hover states, transitions)
- ✅ **Interactive Elements** (navigation, mobile menu, badge download)
- ✅ **Self-Nominate & Nominate Others** CTAs throughout
- ✅ **SEO-Friendly** structure with semantic HTML
- ✅ **Zero Dependencies** (pure HTML/CSS/JavaScript, no frameworks needed)

---

## 📁 File Structure

```
prismatiq-website/
├── index.html          # Home/Thank You page (Tally redirect destination)
├── about.html          # About & Categories page
├── timeline.html       # Timeline & How to Participate
├── recognition.html    # Judging & Recognition details
├── connect.html        # Contact & FAQ page
├── styles.css          # Main stylesheet (all brand colors and styling)
├── script.js           # JavaScript for interactivity
└── README.md           # This file
```

---

## 🚀 Quick Start (5 Minutes)

### **Option 1: Test Locally**

1. **Download all files** to a folder on your computer
2. **Open `index.html`** in your web browser (double-click it)
3. **Navigate** between pages using the menu
4. **Test** on mobile by resizing your browser window

That's it! No installation or setup needed.

---

### **Option 2: Deploy Online (Free)**

Choose any of these free hosting platforms:

#### **A. Netlify (Recommended - Easiest)**

1. Go to [netlify.com](https://www.netlify.com/)
2. Sign up for free account
3. Drag and drop your entire `prismatiq-website` folder onto Netlify
4. Get your live URL instantly (e.g., `prismatiq-awards.netlify.app`)
5. **Optional:** Connect a custom domain

**Pros:** Instant deploy, automatic HTTPS, easy updates

---

#### **B. GitHub Pages (Free + Version Control)**

1. Create a GitHub account at [github.com](https://github.com)
2. Create new repository called `prismatiq-awards`
3. Upload all your files to the repository
4. Go to Settings → Pages
5. Select "main" branch and click Save
6. Your site will be live at `yourusername.github.io/prismatiq-awards`

**Pros:** Free forever, version control, easy collaboration

---

#### **C. Vercel (Fast & Professional)**

1. Go to [vercel.com](https://vercel.com/)
2. Sign up with GitHub or email
3. Click "New Project"
4. Import your folder
5. Deploy in seconds

**Pros:** Lightning-fast CDN, preview deployments for testing

---

## 🔗 CRITICAL: Setting Up Your Links

Before going live, you MUST update these links:

### **1. Badge Download Link**

**File:** `script.js` (Line 16-18)
**Current:**
```javascript
const badgeURL = 'https://drive.google.com/uc?export=download&id=YOUR_FILE_ID_HERE';
```

**What to do:**
1. Upload your nominee badge PNG to Google Drive
2. Share → "Anyone with link can view"
3. Get the file ID from the share link
4. Replace `YOUR_FILE_ID_HERE` with your actual file ID

**Example:**
```javascript
const badgeURL = 'https://drive.google.com/uc?export=download&id=1AbC123XyZ456';
```

---

### **2. Tally Form Links**

**Files:** All pages (search for `href="#"` in nomination buttons)

**Find these buttons:**
- "Self-Nominate Now"
- "Nominate Someone Else"
- "Start Your Application"

**Replace with:**
- Self-nominate form: `https://tally.so/r/YOUR-FORM-ID`
- Nominate others form: `https://tally.so/r/YOUR-OTHER-FORM-ID`

**Example in `index.html` (Line 131):**
```html
<!-- BEFORE -->
<a href="#" class="btn btn-primary">Nominate Someone Else</a>

<!-- AFTER -->
<a href="https://tally.so/r/mY12aB" class="btn btn-primary">Nominate Someone Else</a>
```

---

### **3. Social Media Links**

**Files:** All pages (in footer and Connect page)

**Find:**
```html
<a href="#" target="_blank">Instagram</a>
<a href="#" target="_blank">LinkedIn</a>
```

**Replace with:**
```html
<a href="https://instagram.com/prismatiqimpact" target="_blank">Instagram</a>
<a href="https://linkedin.com/company/prismatiq" target="_blank">LinkedIn</a>
```

---

### **4. Tally Form Redirect**

Once your website is live:

1. Copy your website URL (e.g., `https://prismatiq-awards.netlify.app`)
2. Open your Tally form settings
3. Go to "After Submit" → Enable "Redirect on completion"
4. Paste your website URL with `/index.html` at the end
5. Example: `https://prismatiq-awards.netlify.app/index.html`

**Result:** Form submissions → Thank You page with badge download! ✅

---

## 🎨 Customization Guide

### **Colors**

All colors are defined in `styles.css` at the top (Lines 8-21):

```css
:root {
    --dark-bg: #2B2D35;          /* Main dark background */
    --gold: #D4AF37;              /* Gold accents */
    --purple: #B366FF;            /* Prism purple */
    --pink: #FF6BD6;              /* Prism pink */
    --cyan: #00D4FF;              /* Prism cyan */
    /* ...and more */
}
```

To change a color, update the hex value. Changes apply site-wide automatically!

---

### **Fonts**

Current fonts:
- **Headlines:** Space Grotesk (modern, geometric)
- **Body text:** Montserrat (clean, professional)

To change fonts:
1. Go to [Google Fonts](https://fonts.google.com)
2. Select your fonts
3. Copy the `<link>` code
4. Replace the font links in the `<head>` of each HTML file
5. Update font variables in `styles.css` (Lines 19-20)

---

### **Content Changes**

All text is directly in the HTML files. To edit:
1. Open the relevant `.html` file in any text editor
2. Find the text you want to change
3. Edit it (keep HTML tags intact)
4. Save and refresh browser

---

## 📱 Mobile Responsiveness

The site is fully responsive and works perfectly on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px - 1920px)
- ✅ Tablet (768px - 1366px)
- ✅ Mobile (320px - 767px)

Test it by:
1. Opening the site in your browser
2. Press `F12` to open Developer Tools
3. Click the mobile device icon (top left)
4. Test different screen sizes

---

## 🧪 Testing Checklist

Before launching, verify:

**Navigation:**
- [ ] All menu links work on all pages
- [ ] Mobile menu opens/closes properly
- [ ] Active page highlighted in menu

**Content:**
- [ ] All text is accurate (no typos)
- [ ] Categories match your playbook
- [ ] Timeline phases are correct
- [ ] Contact email is correct

**Links:**
- [ ] Badge download link works
- [ ] Tally form links work
- [ ] Social media links work
- [ ] Email links open email app

**Visual:**
- [ ] Site looks good on desktop
- [ ] Site looks good on mobile
- [ ] All colors are correct
- [ ] Animations work smoothly

**Forms:**
- [ ] Tally form redirects to Thank You page
- [ ] Badge downloads successfully
- [ ] Both self-nominate and nominate-others buttons work

---

## 🔧 Common Issues & Fixes

### **Issue 1: "Badge won't download"**

**Fix:**
- Make sure Google Drive link format is correct:
  - ✅ `https://drive.google.com/uc?export=download&id=FILE_ID`
  - ❌ `https://drive.google.com/file/d/FILE_ID/view`
- Check file sharing permissions: "Anyone with link can view"

---

### **Issue 2: "Tally form doesn't redirect to my site"**

**Fix:**
- Include `/index.html` in your redirect URL
- Make sure URL starts with `https://`
- Test in incognito mode (clears cache)

---

### **Issue 3: "Mobile menu doesn't work"**

**Fix:**
- Make sure `script.js` is in the same folder as HTML files
- Check browser console for errors (F12 → Console tab)
- Verify `<script src="script.js"></script>` is at bottom of HTML

---

### **Issue 4: "Colors look different on mobile"**

**Fix:**
- Some older mobile browsers don't support CSS gradients well
- Use solid fallback colors in `styles.css`
- Test on actual devices, not just browser tools

---

## 🎯 Self-Nominate vs. Nominate Others Feature

This website supports **both** nomination types:

### **Self-Nomination:**
- User nominates themselves
- They complete the form directly
- Get instant nominee badge
- Full control over their submission

### **Nominate Someone Else:**
- User nominates another person
- Nominee receives email/link to complete form
- Both get recognition
- Encourages organic reach

**Implementation:**
- Two separate CTAs throughout site
- Same destination page (Thank You) after form
- Both paths get equal treatment and recognition

**To set up:**
1. Create two Tally forms (or use conditional logic in one form)
2. Link appropriate buttons to each form
3. Ensure both forms redirect to your Thank You page

---

## 📊 Analytics (Optional)

Want to track visitors? Add Google Analytics:

1. Create account at [analytics.google.com](https://analytics.google.com)
2. Get your tracking ID (e.g., `G-XXXXXXXXXX`)
3. Add this code to `<head>` of every HTML file:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🚀 Performance Tips

The site is already optimized, but you can make it even faster:

1. **Compress images** before uploading (use [tinypng.com](https://tinypng.com))
2. **Minify CSS/JS** for production (use [minifier.org](https://www.minifier.org))
3. **Enable caching** if your host supports it (Netlify does this automatically)
4. **Use a CDN** (Vercel and Netlify include this)

---

## 🆘 Support & Questions

**Need help?**
- Check the FAQ section on the Connect page
- Review this README carefully
- Test in different browsers (Chrome, Firefox, Safari)
- Use browser Developer Tools (F12) to debug issues

**Common browsers to test:**
- Chrome (most common)
- Safari (iOS users)
- Firefox (good for debugging)
- Edge (Windows users)

---

## 📝 Update Log

**Version 1.0** (Current)
- Initial complete website
- All 5 pages functional
- Responsive design
- Self-nominate & nominate others
- Badge download integration
- FAQ included

---

## ✅ Launch Checklist

Print this and check off as you go:

**Pre-Launch:**
- [ ] All HTML files downloaded
- [ ] Tested locally in browser
- [ ] Links updated (badge, forms, social)
- [ ] Content proofread
- [ ] Mobile tested

**Deployment:**
- [ ] Hosting platform chosen (Netlify/GitHub/Vercel)
- [ ] Files uploaded
- [ ] Live URL obtained
- [ ] Site accessible from phone and desktop

**Integration:**
- [ ] Tally form redirect set to Thank You page
- [ ] Badge download tested end-to-end
- [ ] Both nomination types work
- [ ] Email links open correctly

**Marketing:**
- [ ] Social media accounts linked
- [ ] Email address confirmed
- [ ] Domain name (if using custom domain)
- [ ] Analytics set up (optional)

---

## 🎉 You're Ready to Launch!

This website is **production-ready** right out of the box. Just:

1. ✅ Update your links (badge, forms, social media)
2. ✅ Deploy to hosting platform
3. ✅ Set Tally redirect
4. ✅ Test everything
5. ✅ **Go live!** 🚀

---

## 💡 Pro Tips

**Start Simple:**
- Launch with just index.html (Thank You page) first
- Add other pages over the next few days
- Your URL never changes, so no broken links!

**Iterate Based on Feedback:**
- Watch how users interact with the site
- Adjust based on questions you receive
- Update FAQ as common questions emerge

**Keep it Fast:**
- Simple is better than fancy
- Every feature should serve a purpose
- Test load times regularly

**Build Community:**
- Share nominee badges on social media
- Feature stories from nominees
- Celebrate every application

---

## 📞 Final Notes

**This website is designed to:**
- ✅ Serve as your Tally form redirect (Thank You page)
- ✅ Provide complete information about the awards
- ✅ Support both self-nomination and third-party nominations
- ✅ Look professional and brand-aligned
- ✅ Work flawlessly on all devices
- ✅ Require zero maintenance after setup

**No coding knowledge required!** Just update the links, deploy, and you're live.

**Questions?** Review the troubleshooting section or test thoroughly in your browser's Developer Tools.

---

**Built with ❤️ for the Prismatiq Impact Awards 2025**

*Recognizing ideas that turn clarity into impact.*

---
