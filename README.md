# BuildWise Construction Company Website

A complete, modern static construction company site built with **HTML/CSS/JS** using **GSAP animations**. Includes an Admin Panel (no backend) for managing reviews and contact messages, all data in **localStorage**.

## Features
- Home, Services, Projects, Reviews, Contact (fully responsive)
- GSAP-powered animations (scroll, hero, elements)
- Customer Reviews (users submit, admin approves/deletes)
- Contact form (messages saved to localStorage, admin can view/delete)
- Sticky navigation bar, project grid, stylish layouts
- Separate Admin panel for content management

## LocalStorage Usage
- Reviews are saved to `buildwise_reviews` (objects with name, message, status, created)
- Contact messages saved to `buildwise_contacts` (name, email, message, created)
- Admin credentials stored in `buildwise_admin` (initial: username=`admin`, password=`buildwise2025`)
- Admin session is kept in `sessionStorage` as `bw_isAdmin`

## How to Run
1. Open `index.html` in your browser for the main site.
2. For admin, open `admin.html` and log in:
   - **Username:** `admin`
   - **Password:** `buildwise2025`
3. Content entered via forms appears/disappears instantly using localStorage. Demo/test easily—no server needed!

---

**All code is clean, commented, and modular. Feel free to customize!**
