# How to Connect the Contact Form to Your Gmail
## Using EmailJS — Free, No Server Needed

Every time a visitor fills in the enquiry form on your website,
you will receive a full email at ahezatours.travel@gmail.com
with their name, email, experience interest, travel dates, group type and message.

---

## Step-by-Step Setup (takes about 10 minutes)

---

### STEP 1 — Create a Free EmailJS Account
1. Go to: https://www.emailjs.com
2. Click "Sign Up Free"
3. Register with your email: ahezatours.travel@gmail.com
4. Verify your email address

---

### STEP 2 — Get Your Public Key
1. Inside EmailJS dashboard, click your account name (top right)
2. Click "Account"
3. You will see your **Public Key** — copy it (looks like: "abc123XYZ")
4. Open the file: `index.html`
5. Find this line near the bottom:
   ```
   emailjs.init({ publicKey: 'YOUR_PUBLIC_KEY' });
   ```
6. Replace `YOUR_PUBLIC_KEY` with your actual key, e.g.:
   ```
   emailjs.init({ publicKey: 'abc123XYZ' });
   ```

---

### STEP 3 — Connect Your Gmail (Email Service)
1. In EmailJS dashboard, click "Email Services" in the left menu
2. Click "Add New Service"
3. Choose "Gmail"
4. Click "Connect Account" and log in with ahezatours.travel@gmail.com
5. Give it a name like: `aheza_gmail`
6. Click "Create Service"
7. You will see a **Service ID** (looks like: "service_abc123") — copy it
8. Open `assets/js/main.js`
9. Find this line:
   ```
   'YOUR_SERVICE_ID',
   ```
10. Replace it with your Service ID, e.g.:
    ```
    'service_abc123',
    ```

---

### STEP 4 — Create an Email Template
1. In EmailJS dashboard, click "Email Templates" in the left menu
2. Click "Create New Template"
3. Set the **Subject** to:
   ```
   New Trip Enquiry from {{from_name}} — Aheza Tours
   ```
4. Set the **Body** to (copy exactly):

   ```
   You have a new enquiry from your website!

   Name:           {{from_name}}
   Email:          {{from_email}}
   Country:        {{country}}
   Phone:          {{phone}}
   Experience:     {{experience}}
   Travelling as:  {{travel_type}}
   Travel Style:   {{travel_style}}
   Travel Dates:   {{travel_dates}}
   Group Size:     {{num_people}}

   Message:
   {{message}}

   ---
   Reply directly to: {{from_email}}
   Sent from Aheza Tours website contact form.
   ```

5. Set **To Email** to: ahezatours.travel@gmail.com
6. Set **From Name** to: Aheza Tours Website
7. Click "Save"
8. You will see a **Template ID** (looks like: "template_xyz789") — copy it
9. Open `assets/js/main.js`
10. Find this line:
    ```
    'YOUR_TEMPLATE_ID',
    ```
11. Replace it with your Template ID, e.g.:
    ```
    'template_xyz789',
    ```

---

### Auto-Reply and Contact Capture

The website sends both the standard enquiry fields (`from_name`, `from_email`,
`reply_to`, and the trip details) and compatibility fields (`name`, `email`,
`title`, and `time`) used by the linked templates.

1. In the **Contact Us** template's **Auto-Reply** tab, link the **Auto-Reply**
   template.
2. In that template, set **To Email** to `{{email}}`, **From Name** to
   `Aheza Tours`, and **Reply To** to `ahezatours.travel@gmail.com`.
3. Use `{{name}}`, `{{title}}`, and `{{message}}` in the reply body.
4. In the **Contact Us** template's **Contacts** tab, enable **Save Contacts**
   and map **Contact Email** to `{{email}}`, **Contact Name** to `{{name}}`,
   and **Contact Phone** to `{{phone}}`.

The auto-reply request uses additional EmailJS quota. Test with an address you
can access and check both the reply and the saved contact.

### STEP 5 — Test It
1. Open your website
2. Fill in the contact form and submit
3. Check ahezatours.travel@gmail.com — you should receive the enquiry email!

---

## Free Plan Limits
EmailJS free plan allows **200 emails per month**.
If you need more, their paid plans start at $15/month for 1,000 emails.

---

## What the Email Will Look Like

Subject: New Trip Enquiry from John Smith — Aheza Tours

> You have a new enquiry from your website!
>
> Name:           John Smith
> Email:          john@example.com
> Experience:     Gorilla Trekking
> Travelling as:  Couple / Honeymoon
> Travel Dates:   August 2025
> Group Size:     2
>
> Message:
> We are planning our honeymoon and would love to do gorilla trekking.
> What packages do you offer for couples?
>
> Reply directly to: john@example.com

---

## Need Help?
Contact EmailJS support: https://www.emailjs.com/docs/
Or WhatsApp your developer with this guide.
