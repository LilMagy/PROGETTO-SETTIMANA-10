import { Component } from "react";

// Rete di sicurezza: niente schermo bianco in caso di errore imprevisto
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="message-page">
          <h1>Qualcosa è andato storto</h1>
          <p>Si è verificato un errore imprevisto.</p>
          <a className="btn" href="/">
            Torna alla home
          </a>
        </div>
      );
    }
    return this.props.children;
  }
}
