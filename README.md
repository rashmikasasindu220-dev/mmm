# Earn Craft + Earn Hub Demo Website

මෙය XAMPP නැතිව open කළ හැකි static demo website එකකි.

## විවෘත කරන ආකාරය

1. ZIP file එක extract කරන්න.
2. `index.html` double-click කරන්න.
3. පාලක panel එකට යාමට `admin.html` open කරන්න.

## Website structure

- `index.html` — Earn Craft customer website
- `admin.html` — පාලක panel එක
- `assets/css/style.css` — design/theme file එක
- `assets/js/app.js` — customer side demo logic එක
- `assets/js/admin.js` — admin side demo logic එක

## ප්‍රධාන modules

### 1. Earn Craft video buying

- Earn Craft සඳහා වෙනම login එකක් ඇත.
- පරිශීලකයා video එකෙන් video එක access request කළ හැකිය.
- WhatsApp request එක auto-open වේ.
- Admin panel එකේ Earn Craft section එකෙන් approve/reject කළ හැකිය.
- Approved වූ video පමණක් user dashboard එකේ unlock වේ.

### 2. Earn Hub lifetime access

- Earn Hub යනු Earn Craft website එකේ තිබෙන වෙනම section එකකි.
- Earn Hub සඳහා වෙනම login එකක් ඇත.
- පරිශීලකයා එක් lifetime access request එකක් යවයි.
- Admin panel එකේ Earn Hub section එකෙන් approve/reject කළ හැකිය.
- Approved වූ පසු Earn Hub videos සහ micro jobs පෙන්වයි.

## Admin login

Email: `admin@earncraft.lk`

Code: `1234`

## WhatsApp number වෙනස් කිරීම

`assets/js/app.js` file එකේ මෙය සොයන්න:

```js
const WHATSAPP_NUMBER = '94762041031';
const DISPLAY_PHONE = '0762041031';
```

අවශ්‍ය අංකයට වෙනස් කරන්න.

## GitHub Pages publish කිරීම

1. GitHub repository එකක් සාදන්න.
2. මෙම folder එකේ files upload කරන්න.
3. Repository Settings → Pages වෙත යන්න.
4. Branch එක `main` ලෙස තෝරන්න.
5. Save කරන්න.

## වැදගත් සටහන

මෙය static demo website එකකි. `localStorage` browser එක තුළ පමණක් data save කරයි. සැබෑ paid video system එකක් සඳහා backend server, secure database, real authentication, payment verification සහ video protection අවශ්‍ය වේ.
