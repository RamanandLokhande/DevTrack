export function getErrorMessage(error) {
  const data = error.response?.data;

  if (Array.isArray(data?.errors)) {
    return data.errors
      .map((item) => item.msg || item.message)
      .filter(Boolean)
      .join(". ");
  }

  if (data?.message) {
    return data.message;
  }

  if (error.code === "ECONNABORTED") {
    return "Request timed out. Please try again.";
  }

  if (error.code === "ERR_NETWORK") {
    return "Unable to connect to the server.";
  }

  return error.message || "Something went wrong.";
}