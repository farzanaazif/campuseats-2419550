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