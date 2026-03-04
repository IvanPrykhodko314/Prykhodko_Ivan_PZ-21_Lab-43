const initialState = {
  shoppingList: []
};

const shoppingReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      return {
        ...state,
        shoppingList: [...state.shoppingList, { name: action.payload, quantity: 1 }]
      };
    case 'REMOVE_ITEM':
      return {
        ...state,
        shoppingList: state.shoppingList.filter((_, index) => index !== action.payload)
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        shoppingList: state.shoppingList.map((item, index) =>
          index === action.payload.index
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };
    default:
      return state;
  }
};

export default shoppingReducer;
