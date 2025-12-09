const initialState = {
  loading: false,
  data: null,
  error: null,
};

const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case "PROFILE_REQUEST":
      return { ...state, loading: true };

    case "PROFILE_SUCCESS":
      return { loading: false, data: action.payload, error: null };

    case "PROFILE_FAIL":
      return { loading: false, data: null, error: action.payload };

    case "PROFILE_UPDATE_SUCCESS":
      return { ...state, data: action.payload, loading: false };

    default:
      return state;
  }
};

export default profileReducer;

const incrementReducer = (state = 0, action) => {
  switch (action.type) {
    case "INCREMENT_COUNTER": 
      return state + 1;

  case "DECREMENT_COUNTER":   
    return Math.max(0, state - 1);

    default:
      return state;
  }
};

export { incrementReducer };