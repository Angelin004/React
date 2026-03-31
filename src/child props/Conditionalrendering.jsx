function ConditionalRendering() {

  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <h1>Welcome to home page</h1> : <h1>Please login</h1>}
      {isLoggedIn && <h1>Welcome to home page</h1>}
    </div>
  );

}

export default ConditionalRendering;