import todosReducer from './reducers/todosReducer.js';
import shoppingReducer from './reducers/shoppingReducer.js';

let todosState = todosReducer(undefined, {});
todosState = todosReducer(todosState, { type: 'ADD_TODO', payload: 'Mark project as complete' });
todosState = todosReducer(todosState, { type: 'ADD_TODO', payload: 'Read a book' });
todosState = todosReducer(todosState, { type: 'TOGGLE_TODO', payload: 1 });
todosState = todosReducer(todosState, { type: 'REMOVE_TODO', payload: 0 });
console.log('Todos:', todosState);

let shoppingState = shoppingReducer(undefined, {});
shoppingState = shoppingReducer(shoppingState, { type: 'ADD_ITEM', payload: 'Milk' });
shoppingState = shoppingReducer(shoppingState, { type: 'ADD_ITEM', payload: 'Bread' });
shoppingState = shoppingReducer(shoppingState, { type: 'ADD_ITEM', payload: 'Eggs' });
shoppingState = shoppingReducer(shoppingState, { type: 'UPDATE_QUANTITY', payload: { index: 1, quantity: 3 } });
shoppingState = shoppingReducer(shoppingState, { type: 'REMOVE_ITEM', payload: 0 });
console.log('Shopping List:', shoppingState);
