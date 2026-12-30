import { Component, type ContextType, type ErrorInfo, type ReactNode } from "react";
import { config } from "../config";
import { LoadingContext } from "../context/LoadingProvider";

// The portfolio must remain usable if WebGL or the optional 3D chunk fails.
export default class CharacterBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  static contextType = LoadingContext;
  declare context: ContextType<typeof LoadingContext>;
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.context?.setLoading(100);
    console.error("Unable to load the 3D character", error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="character-container">
        <img
          className="character-fallback"
          src="/images/suraj-portrait.jpg"
          alt={config.developer.fullName}
        />
      </div>
    );
  }
}
