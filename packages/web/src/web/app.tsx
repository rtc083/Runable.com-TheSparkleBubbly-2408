import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Legal from "./pages/legal";
import Weddings from "./pages/weddings";
import Faq from "./pages/faq";
import Recipes from "./pages/recipes";
import About from "./pages/about";
import NotFound from "./pages/not-found";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";
import "./footer-map.css";
import "./estimator.css";
import "./hero-collection.css";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/">
          <Index />
        </Route>
        <Route path="/weddings-events">
          <Weddings />
        </Route>
        <Route path="/faq">
          <Faq />
        </Route>
        <Route path="/recipes-and-pairings">
          <Recipes />
        </Route>
        <Route path="/about">
          <About />
        </Route>
        <Route path="/terms-of-service">
          <Legal kind="terms" />
        </Route>
        <Route path="/shipping-policy">
          <Legal kind="shipping" />
        </Route>
        <Route path="/returns-and-refunds">
          <Legal kind="returns" />
        </Route>
        <Route path="/privacy-policy">
          <Legal kind="privacy" />
        </Route>
        <Route>
          <NotFound />
        </Route>
      </Switch>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
    </Provider>
  );
}

export default App;
