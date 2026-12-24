# Nirogi website (Next.js)

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # production build

## Contact form setup (Resend)

The contact form sends emails via [Resend](https://resend.com). Set these environment variables:

    RESEND_API_KEY=re_xxxxxxxxxx        # from resend.com/api-keys
    SALES_EMAIL=sales@yourcompany.com   # where enquiries go
    RESEND_FROM_EMAIL=noreply@yourdomain.com  # (optional) verified sender

Create a `.env.local` file in the project root:

    RESEND_API_KEY=re_your_key_here
    SALES_EMAIL=your@email.com

On Vercel, add these in Settings → Environment Variables.

**Note:** Until you verify your own domain in Resend, emails are sent from `onboarding@resend.dev` (works for testing).

## Deployment

Deploy to [Vercel](https://vercel.com) — just connect your GitHub repo and it handles everything.

## Customisation

- Colours: variables at the top of `app/globals.css`
- Feature screens: replace mock tables in `components/Showcase.js` with real screenshots
