# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):Deepseek
- What I asked for: 
	1)Why is there letter M after I changed the codes 
	=It means the codes have been modified and not change/push into github yet
	2)Briefly explain what is codes all about in each page
- What I kept, changed or rejected, and why: -
- One thing the AI got wrong and how I fixed it:-

## Week 2
- Tool(s): Deepseek, Claude AI
- What I asked for: I asked the AI to help me creating the components to use props, manage state for the cart and selected vendor, and implement my personal feature.
- What I kept, changed or rejected, and why: - 
- One thing the AI got wrong and how I fixed it: -

## Week 3

- Tool(s):DeepSeek, Claude AI

- What I asked for:
- I asked the AI to help me refactor my Week 2 static components into a dynamic cart using `useState` and `reduce()`.
- I asked for the exact code to create the `CheckoutForm` with validation (using controlled inputs).
- I asked why my `vendors.json` file was throwing an "Unexpected token" error when I moved my data to the `public` folder.
- I asked for the code that I need TO DO that left in blank in lab sheet and ask them to explain what they are all about

- What I kept or changed:
- I kept the cart logic the AI provided, but I changed the `MAHALLAHS` array in the checkout form to include my own actual mahallah names.

- One thing the AI got wrong: -

## Week 4

- Tool(s):DeepSeek, Claude AI

- What I asked for:
- I asked all about the instructions given (B1, B2, B3) and explanation from AI.
- I asked about my personal feature.
- I asked why /cart showed a blank page and why Vendors showed “Failed to fetch”.
- I asked to tidy the cart page layout, add comments to my code, and add a delete-order button on the Orders page.
- I asked to comment overall my work

- What I kept or changed:
- I kept the CheckoutForm fix, which uses my real state variables (name, mahallah, pickupTime) and defines errors and isValid from validate().

- One thing the AI got wrong: Sometimes they confused with the page that I am talking about

## Week 6

- Tool(s):DeepSeek

- What I asked for:
- Step-by-step guidance for Week 6 lab tasks like connecting Firestore in firebase.js, seeding demo data, building real-time hooks like useVendors and useVendor. 
- How to accomplish the TO-DO tasks and why like that
- How to build my personal feature: search menu by name.
- How OrdersPage.jsx works

- What I kept or changed:
- I kept the Firestore query patterns like onSnapshot, writeBatch, where('studentUid', '==', uid), and where('keywords', 'array-contains', term) and adapted them to match my existing project files and prop names such as keeping onQty={changeQty} in CartPage.jsx. I changed the search input placeholder to just "Search menu", a simpler one compared to what AI gave. I also re-seeded Firestore via 
/seed so menu items included the new keywords array.

- One thing the AI got wrong: 

## Week 7

- Tool(s):DeepSeek

- What I asked for:
- Step-by-step guidance for Week 7 lab tasks like my React/Firebase project, specifically updating AuthProvider.jsx, vendors.js, orders.js, App.jsx, MenuManager.jsx, and firestore.rules.
- How to set up the Firestore rules playground tests.
- How to build the Digit 0 personal feature: editing/searching menu keywords. 


- What I kept or changed:
- I kept the role-based authentication logic, the subscribeToVendorOrders and updateOrderStatus functions, the Firestore rules for users/vendors/menu/orders, and the KeywordEditor component in MenuManager.jsx. 
- I changed the placeholder IDs to match my own Firestore documents.


- One thing the AI got wrong: 

## Week 8

- Tool(s):DeepSeek

- What I asked for:
- Help finding and using the React DevTools Profiler to record before/after cart updates.
- Help updating CartProvider.jsx with useCallback and useMemo, and wrapping MenuItemCard.jsx in React.memo.
- Help fixing App.jsx and Layout.jsx for React.lazy and Suspense.
- Help setting up Firebase Hosting 
- Help in my personal feature (digit 0: search menu by name with useMemo).


- What I kept or changed:
- Kept the useCallback and useMemo structure in CartProvider.jsx, but adjusted property names to match my project.
- Kept the searchMenu pure function and 4 Vitest cases in features.test.js
- Kept validateCheckout in src/validation.js and removed the old inline validate function from CheckoutForm.jsx.

- One thing the AI got wrong: 
- When 'npm run build' failed with 'errors: [Getter/Setter]', the AI first guessed it was a Vite minify/Terser issue and suggested changing vite.config.js. The real cause was duplicate declarations in App.jsx, old static imports mixed with new lazy() imports and a broken edit in Layout.jsx. Deleting the old static imports fixed the build without changing Vite config.