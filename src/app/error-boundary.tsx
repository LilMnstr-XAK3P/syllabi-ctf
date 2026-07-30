import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<
  { children: ReactNode },
  { error?: string }
> {
  state: { error?: string } = {};

  static getDerivedStateFromError(): { error: string } {
    return { error: "The pilot could not display this screen." };
  }

  componentDidCatch(): void {
    // Deliberately no logging: pilot content must not leave the page or console.
  }

  render(): ReactNode {
    if (this.state.error) {
      return (
        <main id="main" className="page">
          <h1>Something went wrong</h1>
          <p role="alert">
            {this.state.error} Your browser-local data has not been transmitted.
          </p>
          <a className="button" href="#/">
            Return to pilot home
          </a>
        </main>
      );
    }
    return this.props.children;
  }
}
