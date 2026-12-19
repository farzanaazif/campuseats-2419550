# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
=Imperative means we manually write the exact steps to change the screen like giving someone turn-by-turn directions. Declarative means we just tell React what the final screen should look like, and React does the hard work of updating it for us.
2. Why must a component name start with a capital letter?
=React uses capital letters to tell the difference between custom components and normal HTML tags.
3. What does a fragment <>...</> do, and why not just use a <div>?
=A fragment can group multiple pieces of code together without adding a new, invisible box to the website. We use it instead of a <div> because adding too many <div> tags clutters up the page and can mess up website's layout.
4. Name one benefit of splitting the UI into small components.
=It makes the code much easier to reuse and fix. Just like Lego bricks, we can build a small piece like a button, once and use it all over the website, and if it breaks, we only have to fix it in one place.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you 
never call setOrders yourself.
= When we click Place order, 'CheckoutForm' validates the form and calls 'handlePlaceOrder(details)' in 'CartPage.jsx'. Then,'handlePlaceOrder' calls 'placeOrders(user, cart, details)' from 'src/services/orders.js'.'placeOrders' groups cart items by vendor and uses 'writeBatch(db)' to save new order per vendor in the orders collection. After 'await batch.commit()', 'CartPage' calls 'clearCart()' and navigates to '/orders'. On the 'OrdersPage', 'useMyOrders()' calls 'subscribeToMyOrders(user.uid, ...)', which uses Firestore 'onSnapshot' to listen for that student's orders. We never call setOrders by our own because 'onSnapshot' automatically sends the new order from Firestore into React state whenever the database updates.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?
= Orders is a top-level collection because orders need to be queried across the system, for example by studentUid or by vendorId. Each order copies vendorName and each item's name and price to keep a permanent record of what was bought and how much was paid. If a vendor changes their shop name or menu prices later, old orders still show the correct historical details. 

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.
= My personal feature is digit 0, search menu by name.  The data is stored in the subcollection vendors/{vendorId}/menu/{itemId}. Each menu has keyword array field with lowercase words from the item name. The line of code that reads it is in src/services/vendors.js inside subscribeToMenuSearch:
'const q = term ? query(menuCol, where('keywords', 'array-contains', term)) : menuCol'

# Bug hit
1. What happened: Firestore writes were blocked shows that insufficient permissions.
2. The cause: The test rule date had already expired - (request.time < timestamp.date(2026, 12, 3)). Thus, writes failed.
3. Fix: Changed the rule to a future date and clicked Publish.

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.
- One rule: 
    match /menu/{itemId} {
        allow read: if true;
        allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
    }
- match /menu/{itemId}: This targets every menu item document inside a specific vendor's menu subcollection.

- allow read: if true;: Anyone can read menu items, even if they are not logged in, so students can browse shop menus and search items by keyword.

- allow write:...: This controls creating, updating, and deleting menu items such as changing price, availability, or keywords.

- isAdmin(): Allows an admin to write to any menu item.

- signedIn() && vendorOwner(vendorId) == request.auth.uid: Allows a logged-in user to write only if they are the owner of that specific stall.

- What stops everyone else: If the user is not logged in or not an admin, and their UID does not match ownerUid, the condition fails and Firestore blocks the write with permission-denied. This prevents students or other vendors from editing a stall's menu.


2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules? 
- users: A user can read only their own profile, while an admin can read everyone's profile. When writing, a user can create their own document only as a student and cannot change their own role. Only an admin can change roles or delete user documents.

- vendors: Anyone can read approved stalls (approved == true), while the stall owner and admins can also see unapproved ones. A signed-in user can apply to open a stall (with approved == false and themselves as ownerUid), and the owner can update their own stall without changing approved or ownerUid. Only an admin can delete a stall.

- menu: Anyone can read menu items. Only an admin or the owner of that stall can add, update, or delete menu items.

- orders: Only the student who placed the order, the stall owner, or an admin can read it. A student can create their own order with status 'Received' and can delete it or change pickupTime only while it is still 'Received'. The stall owner can update only the status field.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price?What actually stops it?
= Hiding buttons in React only hides things on the screen and it does not lock the database. A student can still open the browser console and send an updateDoc request directly to change a menu price. The real protection is Firestore security rules, which run on Google's server before any write is accepted. For menu items, the rule checks whether the logged-in user is an admin or the stall owner (ownerUid). Since a student is neither the owner nor an admin, the server rejects the request with permission-denied. So React controls what users see, while Firestore rules actually stop the change.

# Week 8 reflection

1.  List your tests (at least 3). For each: what it checks, and what bug it would catch.

- validation.test.js: Checks the checkout form rules. A valid order passes, missing fields report errors, and pickup times outside 7:00 am–10:00 pm are rejected. This catches bugs where invalid orders are submitted or opening-hour limits are wrong. 

- features.test.js: Tests my personal feature. It checks a matching name, no match, upper/lower case, and an empty search. This catches bugs where search is case-sensitive or returns the wrong items. 

- MenuItemCard.test.jsx: Checks that the item name and price show correctly, clicking "Add to cart" calls onAdd with the item, and sold-out items disable the button. This catches display bugs and sold-out items still being clickable. 

- ProtectedRoute.test.jsx: Mocks useAuth to check that guests go to the login page while signed-in users see the orders page, preventing unauthenticated access.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

- I deployed the app to Firebase Hosting under project 'campuseats-2419550'. I ran 'firebase login', then 'firebase init hosting' using my existing project, public directory 'dist', single-page app 'Yes', and GitHub 'No'. I checked that firebase.json had the rewrite rule to /index.html, added "deploy": "npm run build && firebase deploy" to package.json, and ran "npm run deploy". 

- My live URL is https://campuseats-2419550.web.app. 

- One problem I hit was "npm run build" failing with the error 'Identifier' 'AdminPage' has already been declared. This happened because App.jsx still had the old normal imports for 'AdminPage', 'DashboardPage', and 'SeedPage' even after I added the new lazy() imports. I fixed it by deleting the old normal imports so each page was only declared once. The build then succeeded, and the rewrite rule in firebase.json stops '/orders' from giving a 404 when refreshed.

3. One decision from Weeks 5–8 you would make differently now, and why.

- I did not optimize how the cart updated the menu page before. Every time a student clicked "Add to cart", the whole menu list and every menu card re-rendered, even though only the cart badge at the top changed. The React Profiler showed the update took 11.8 ms. This time, I fixed this by wrapping MenuItemCard with memo and adding useCallback and useMemo inside CartProvider. After the fix, the same click took only 2.9 ms and the menu cards skipped re-render. Thus, I would use these optimizations from the start so the app stays fast on slower phones and does not waste work on parts of the page that did not change.