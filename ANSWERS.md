### 1. Component Structure  
I split the app into `TicketForm`, `TicketList`, `TicketItem`, `SearchBar`, and `TicketCounter`.  
Each one has its own job — the form handles input, the list shows tickets, `TicketItem` shows one ticket, the search bar filters tickets, and the counter shows how many are open.  
This makes the code cleaner, easier to work on, and easier to test.

### 2. State Management  
I keep all the main data (tickets and search term) in `App.jsx` because it’s the parent of everything.  
That way, all components can use the same data without passing it around too much, and the form and search bar can stay simple.

### 3. Performance Considerations  
If the app had over 1,000 tickets, I’d:  
- Use `React.memo` so ticket items don’t re-render when they don’t need to.  
- Add pagination or infinite scroll so we don’t load all tickets at once.  
- Add a delay (debounce) when typing in search so it doesn’t filter too often.  
- Use a faster way to store and search tickets, like indexing by title/description.

### 4. Search Behavior  
I’d make the search ignore uppercase/lowercase, highlight the words that match, and allow for small typos.  
I’d also add real-time search with a short delay and let people filter by ticket priority.

### 5. Tool Usage  
I used GPT to help quickly set up the components and check my code.  
I Googled some CSS tips and to make sure I was using `Array.filter` correctly.
