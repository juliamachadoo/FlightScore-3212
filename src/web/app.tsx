import { Route, Switch, Redirect } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import { AuthProvider, useAuth } from "./lib/auth-context";
import { ReactNode } from "react";

// Pages
import Landing from "./pages/landing";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import Dashboard from "./pages/app/dashboard";
import Flights from "./pages/app/flights";
import FlightDetail from "./pages/app/flight-detail";
import Import from "./pages/app/import";
import Alerts from "./pages/app/alerts";
import Profile from "./pages/app/profile";
import Reports from "./pages/app/reports";
import Settings from "./pages/app/settings";
import AppLayout from "./components/layout/AppLayout";

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#1E63F6] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }
  if (!user) return <Redirect to="/login" />;
  return <AppLayout>{children}</AppLayout>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login">
        {user ? <Redirect to="/app" /> : <Login />}
      </Route>
      <Route path="/signup">
        {user ? <Redirect to="/app" /> : <Signup />}
      </Route>
      <Route path="/app">
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      </Route>
      <Route path="/app/flights">
        <ProtectedRoute><Flights /></ProtectedRoute>
      </Route>
      <Route path="/app/flights/:id">
        <ProtectedRoute><FlightDetail /></ProtectedRoute>
      </Route>
      <Route path="/app/import">
        <ProtectedRoute><Import /></ProtectedRoute>
      </Route>
      <Route path="/app/alerts">
        <ProtectedRoute><Alerts /></ProtectedRoute>
      </Route>
      <Route path="/app/profile">
        <ProtectedRoute><Profile /></ProtectedRoute>
      </Route>
      <Route path="/app/reports">
        <ProtectedRoute><Reports /></ProtectedRoute>
      </Route>
      <Route path="/app/settings">
        <ProtectedRoute><Settings /></ProtectedRoute>
      </Route>
      <Route>
        <Redirect to="/" />
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <Provider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
