import { Component } from 'react';
import NotFound from '../pages/NotFound';

/**
 * Catches unexpected runtime errors in child routes and renders the 404/Error recovery page.
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <NotFound
          code="ERROR"
          titlePrefix="Something"
          titleHighlight="Went Wrong"
          description="An unexpected issue occurred while loading this view. You can retry or return to the homepage."
          onReset={this.handleReset}
        />
      );
    }

    return this.props.children;
  }
}
