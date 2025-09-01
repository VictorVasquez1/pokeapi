import AuthenticatedApp from "./AuthenticatedApp";
import { useAuth } from "./context/Auth-Context";
import UnathenticatedApp from "./UnathenticatedApp";

function App() {
  const { user } = useAuth();
  return user ? <AuthenticatedApp /> : <UnathenticatedApp />;
}

export default App;
