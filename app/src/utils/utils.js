const getToken = () => {
    const token = localStorage.getItem("token");
    return token;
};

const getTokenBearer = () => {
  const token = getToken();
  return `Bearer ${token}`;
};

export { getToken, getTokenBearer };
 