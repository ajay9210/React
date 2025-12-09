import axios from "axios";

export const fetchProfile = () => async (dispatch) => {
  try {
    dispatch({ type: "PROFILE_REQUEST" });

    const token = localStorage.getItem("token");
    const { data } = await axios.get("http://localhost:4000/api/user/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });

    dispatch({ type: "PROFILE_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "PROFILE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const updateProfile = (updatedData) => async (dispatch) => {
  try {
    dispatch({ type: "PROFILE_REQUEST" });

    const token = localStorage.getItem("token");
    const { data } = await axios.put(
      "http://localhost:4000/api/user/profile/edit",
      updatedData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    dispatch({ type: "PROFILE_UPDATE_SUCCESS", payload: data });
  } catch (error) {
    dispatch({
      type: "PROFILE_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};

export const incrementCounter = (increase) => async (dispatch) => {
  
  dispatch({type: "INCREMENT_COUNTER", payload: increase});

 
}

export const decrementCounter = (decrease) => async (dispatch) => {
  
  dispatch({type: "DECREMENT_COUNTER", payload: decrease});
}
