# Aheza Tours & Travel — QA Report

**Date:** 17 December 2026  
**Environment:** Integrated Chromium browser, local HTTP server, Node.js 24

## Summary

The tested website flows work in the local browser. No uncaught JavaScript errors were observed during the checks. QA found and fixed two review issues: out-of-range ratings could throw a `RangeError`, and title-case Google Sheets headers were not mapped to the lowercase fields expected by the website. Invalid ratings now display as “Rating unavailable,” and sheet fields are read case-insensitively.

## Verified

- **Navigation and responsive layout:** Main page anchors and mobile menu work. Checked widths from 320px to 1440px with no horizontal overflow.
- **Experience details:** All six experience detail modals opened with their expected headings and images.
- **Other modals:** About, trip-planning, video, and gallery lightbox opened and closed. Escape closed the tested blog, about, trip-planning, and video modals and restored page scrolling.
- **Media and images:** The local video and audio played when the site was served over HTTP. Referenced images loaded, including the experience detail images.
- **Country and phone pickers:** Search and selection worked for Rwanda and Kenya; Escape closed an open picker.
- **Contact and trip enquiries:** Experience choices support multiple selections and clear/reset correctly. The forms reject missing experience selections and submit the expected selected values. The contact form restored its button after mocked success and failure; the trip modal restored after mocked success.
- **Email delivery and auto-reply:** After correcting the mappings, submitted one live QA enquiry through the local HTTP site and production EmailJS account. EmailJS history recorded both the Contact Us request and linked Auto-Reply request as **OK**. Both emails arrived in the Aheza Gmail inbox; the auto-reply included the test sender name and selected experience.
- **Automatic contact capture:** Save Contacts is enabled with dynamic email, name, and phone fields. The test sender appeared in the EmailJS Contacts list with the expected name and address. The uniquely marked QA contact was deleted after verification; the existing Aheza business contact was left untouched.
- **EmailJS account/template check:** The business mailbox receives enquiries; the primary message uses the Aheza sender name and sender email as Reply-To. Auto-Reply is addressed to the submitted email and replies from the Aheza mailbox. At the time of the test, the dashboard showed 9 of 200 requests used.
- **Input checks:** Date formatting, leap-day and invalid-calendar dates, email formats, and people-count limits were checked.
- **Reviews:** Star selection, required-field validation, mocked submission/reset, and escaping of review text were checked. A real QA review submission was then confirmed in the live endpoint's GET response, including its name, country, experience, rating, and text.
- **Automated checks:** All 10 Node tests passed. JavaScript syntax checks passed.

## Not verified / limitations

- **Deployment:** The successful end-to-end test used the local HTTP-served website with the production EmailJS account. The updated `assets/js/main.js` must be included in the deployed site before production visitors get the corrected template fields.
- **Email provider coverage:** Auto-reply delivery was verified to a Gmail plus-address alias in the same mailbox; other recipient providers were not tested.
- **Review test data:** The QA row was subsequently removed by the user; a live read-back confirmed it is no longer present. The website/backend has no delete operation.
- **Browser coverage:** Testing used the integrated Chromium browser only; Firefox, Safari, physical mobile devices, and assistive-technology behavior were not tested.
- **Local-file media:** The integrated browser did not load audio/video when the site was opened as `file://`. Both played when served from a local HTTP server, which is the more representative deployment check.

## How to run the automated tests

From the project directory:

```sh
node --test tests/forms.test.cjs
```
